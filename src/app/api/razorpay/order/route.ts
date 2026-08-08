import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import Razorpay from 'razorpay';
import { PRICING_TIERS } from '@/lib/types';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { claimId, tier, amount } = body;

    // Validate tier
    const selectedTier = PRICING_TIERS.find((t) => t.id === tier);
    if (!selectedTier) {
      return NextResponse.json(
        { error: 'Invalid tier selected' },
        { status: 400 }
      );
    }

    // Verify amount matches tier price (prevent price manipulation)
    if (amount !== selectedTier.priceInCents) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      );
    }

    // Verify claim exists and belongs to user
    const { data: claim } = await supabase
      .from('claims')
      .select('*')
      .eq('id', claimId)
      .eq('user_id', user.id)
      .single();

    if (!claim) {
      return NextResponse.json(
        { error: 'Claim not found' },
        { status: 404 }
      );
    }

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: selectedTier.priceInCents, // Razorpay expects amount in smallest currency unit
      currency: 'USD',
      receipt: `claim_${claimId}`,
      notes: {
        claim_id: claimId,
        user_id: user.id,
        tier: tier.toString(),
      },
    });

    // Store transaction record
    await supabase.from('transactions').insert({
      user_id: user.id,
      claim_id: claimId,
      razorpay_order_id: order.id,
      amount: selectedTier.priceInCents,
      currency: 'USD',
      status: 'created',
      tier,
    });

    // Update claim with order info
    await supabase
      .from('claims')
      .update({
        razorpay_order_id: order.id,
        tier,
        status: 'payment_pending',
      })
      .eq('id', claimId);

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error) {
    console.error('Razorpay order error:', error);
    return NextResponse.json(
      { error: 'Failed to create payment order' },
      { status: 500 }
    );
  }
}
