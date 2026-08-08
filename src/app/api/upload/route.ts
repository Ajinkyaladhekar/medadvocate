import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { checkRateLimit, getRateLimitHeaders } from '@/lib/rate-limiter';
import { v4 as uuidv4 } from 'uuid';

// LlamaParse OCR API integration
async function performOCR(fileBuffer: Buffer, fileName: string): Promise<{
  text: string;
  confidence: number;
}> {
  const apiKey = process.env.LLAMAPARSE_API_KEY;
  if (!apiKey) {
    throw new Error('OCR service not configured');
  }

  // Upload to LlamaParse
  const formData = new FormData();
  const uint8Array = new Uint8Array(fileBuffer);
  formData.append('file', new Blob([uint8Array]), fileName);

  const uploadResponse = await fetch('https://api.cloud.llamaindex.ai/api/parsing/upload', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
    },
    body: formData,
  });

  if (!uploadResponse.ok) {
    throw new Error('OCR upload failed');
  }

  const uploadData = await uploadResponse.json();
  const jobId = uploadData.id;

  // Poll for results (with timeout)
  let attempts = 0;
  const maxAttempts = 30;

  while (attempts < maxAttempts) {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const statusResponse = await fetch(
      `https://api.cloud.llamaindex.ai/api/parsing/job/${jobId}/result/text`,
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    );

    if (statusResponse.ok) {
      const resultData = await statusResponse.json();
      const text = resultData.text || resultData.content || '';

      // Calculate confidence based on text quality metrics
      const confidence = calculateConfidence(text);

      return { text, confidence };
    }

    const statusData = await statusResponse.json();
    if (statusData.status === 'ERROR') {
      throw new Error('OCR processing failed');
    }

    attempts++;
  }

  throw new Error('OCR processing timed out');
}

function calculateConfidence(text: string): number {
  if (!text || text.length < 20) return 0;

  let score = 100;

  // Penalize very short text
  if (text.length < 100) score -= 30;
  else if (text.length < 200) score -= 15;

  // Penalize high ratio of special characters (garbled text)
  const specialChars = text.replace(/[a-zA-Z0-9\s.,;:$()-]/g, '').length;
  const specialRatio = specialChars / text.length;
  if (specialRatio > 0.3) score -= 40;
  else if (specialRatio > 0.15) score -= 20;

  // Bonus for recognizable medical/billing terms
  const medicalTerms = ['denial', 'claim', 'patient', 'provider', 'insurance', 'code', 'amount', 'date', 'service', 'diagnosis', 'procedure', 'CPT', 'ICD'];
  const foundTerms = medicalTerms.filter((term) =>
    text.toLowerCase().includes(term.toLowerCase())
  );
  score += Math.min(foundTerms.length * 3, 15);

  return Math.max(0, Math.min(100, Math.round(score)));
}

function extractDenialCode(text: string): string {
  // Common denial code patterns
  const patterns = [
    /(?:denial|reason)\s*(?:code)?[\s:]*([A-Z]{1,3}[-\s]?\d{1,4})/i,
    /(?:CO|PR|OA|PI|CR)[-\s]?\d{1,4}/i,
    /(?:CARC|RARC)[\s:]*(\d{1,4})/i,
    /(?:denial|denied).*?(?:code|reason)[\s:]*([A-Z0-9-]+)/i,
    /\b(CO-\d+|PR-\d+|OA-\d+)\b/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return match[0].trim().toUpperCase();
    }
  }

  // Fallback: look for common denial codes
  const commonCodes = ['CO-4', 'CO-16', 'CO-18', 'CO-29', 'CO-45', 'CO-50', 'CO-97', 'PR-1', 'PR-2', 'PR-3', 'OA-23'];
  for (const code of commonCodes) {
    if (text.toUpperCase().includes(code)) {
      return code;
    }
  }

  return 'UNIDENTIFIED';
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    const rateLimit = checkRateLimit(ip);
    const rateLimitHeaders = getRateLimitHeaders(rateLimit);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Maximum 3 uploads per hour.' },
        { status: 429, headers: rateLimitHeaders }
      );
    }

    // Parse multipart form data
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    // Validate file type
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/tiff', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Accepted: PNG, JPG, WEBP, TIFF, PDF' },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 10MB.' },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    // Get authenticated user (optional for upload, required for claim tracking)
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Perform OCR
    const ocrResult = await performOCR(buffer, file.name);

    // Check confidence threshold
    if (ocrResult.confidence < 80) {
      // Auto-bailout for low confidence
      const claimId = uuidv4();

      if (user) {
        // Store the low-confidence claim
        await supabase.from('claims').insert({
          id: claimId,
          user_id: user.id,
          ocr_text: ocrResult.text,
          ocr_confidence: ocrResult.confidence,
          status: 'low_confidence',
        });
      }

      return NextResponse.json(
        {
          lowConfidence: true,
          confidence: ocrResult.confidence,
          claimId,
          error: 'OCR confidence below threshold. Please upload a clearer image.',
        },
        { status: 200, headers: rateLimitHeaders }
      );
    }

    // Extract denial code
    const denialCode = extractDenialCode(ocrResult.text);

    // Create claim record
    const claimId = uuidv4();

    if (user) {
      // Upload file to Supabase Storage
      const filePath = `${user.id}/${claimId}/${file.name}`;
      await supabase.storage.from('medical-bills').upload(filePath, buffer, {
        contentType: file.type,
      });

      // Create claim in database
      await supabase.from('claims').insert({
        id: claimId,
        user_id: user.id,
        file_url: filePath,
        ocr_text: ocrResult.text,
        denial_code: denialCode,
        ocr_confidence: ocrResult.confidence,
        status: 'ocr_complete',
      });
    }

    return NextResponse.json(
      {
        success: true,
        claimId,
        denialCode,
        ocrText: ocrResult.text,
        confidence: ocrResult.confidence,
        lowConfidence: false,
      },
      { status: 200, headers: rateLimitHeaders }
    );
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'An error occurred processing your file. Please try again.' },
      { status: 500 }
    );
  }
}
