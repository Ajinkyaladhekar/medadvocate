import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createServiceClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-razorpay-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing signature' },
        { status: 400 }
      );
    }

    // Verify webhook signature using crypto
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET!;
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(body)
      .digest('hex');

    if (signature !== expectedSignature) {
      console.error('Webhook signature verification failed');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    // Parse the verified payload
    const event = JSON.parse(body);

    // Handle payment.captured event
    if (event.event === 'payment.captured') {
      const payment = event.payload.payment.entity;
      const orderId = payment.order_id;
      const paymentId = payment.id;

      // Use service role client for webhook operations (no user session)
      const supabase = createServiceClient();

      // Update transaction
      const { data: transaction } = await supabase
        .from('transactions')
        .update({
          razorpay_payment_id: paymentId,
          status: 'captured',
        })
        .eq('razorpay_order_id', orderId)
        .select()
        .single();

      if (!transaction) {
        console.error('Transaction not found for order:', orderId);
        return NextResponse.json(
          { error: 'Transaction not found' },
          { status: 404 }
        );
      }

      // Update claim status
      await supabase
        .from('claims')
        .update({
          razorpay_payment_id: paymentId,
          status: 'processing',
        })
        .eq('id', transaction.claim_id);

      // Trigger fulfillment asynchronously
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
      fetch(`${appUrl}/api/fulfill`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          claimId: transaction.claim_id,
          tier: transaction.tier,
          userId: transaction.user_id,
        }),
      }).catch((err) => {
        console.error('Fulfillment trigger failed:', err);
      });

      return NextResponse.json({ status: 'ok' });
    }

    // Handle payment.failed event
    if (event.event === 'payment.failed') {
      const payment = event.payload.payment.entity;
      const orderId = payment.order_id;

      const supabase = createServiceClient();

      await supabase
        .from('transactions')
        .update({ status: 'failed' })
        .eq('razorpay_order_id', orderId);

      return NextResponse.json({ status: 'ok' });
    }

    // Acknowledge other events
    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}
