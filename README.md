# MedAdvocate — AI-Powered Medical Billing Advocate

A production-ready, full-stack B2C web application that helps patients fight unfair medical bill denials using AI-powered analysis and legal appeal letter generation.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js App Router)          │
├─────────────────────────────────────────────────────────┤
│  Home Page          │  Dashboard         │  Legal Pages  │
│  - Drag & Drop      │  - Claim Tracker   │  - Privacy    │
│  - Image Compress   │  - Secure Vault    │  - Terms      │
│  - Checkout Modal   │  - PDF Downloads   │  - HIPAA      │
└────────┬────────────┴────────┬───────────┴──────────────┘
         │                     │
┌────────▼─────────────────────▼──────────────────────────┐
│                    BACKEND API ROUTES                     │
├─────────────────────────────────────────────────────────┤
│  POST /api/upload          - OCR Processing + Rate Limit │
│  POST /api/razorpay/order  - Create Payment Order        │
│  POST /api/razorpay/webhook - Verify & Process Payment   │
│  POST /api/fulfill         - Generate Appeal + Mail      │
└────────┬────────────────────────────────────────────────┘
         │
┌────────▼────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                      │
├─────────────────────────────────────────────────────────┤
│  Supabase    │  LlamaParse  │  Anthropic  │  Razorpay   │
│  (DB + Auth) │  (OCR)       │  (Claude)   │  (Payments) │
│              │              │             │             │
│  Lob API     │              │             │             │
│  (USPS Mail) │              │             │             │
└─────────────────────────────────────────────────────────┘
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Payments | Razorpay |
| OCR | LlamaParse API |
| AI | Anthropic Claude |
| PDF | PDFKit |
| Mailing | Lob API (USPS Certified) |
| Image Compression | browser-image-compression |

## Security Features

- **API Rate Limiting**: Max 3 uploads per IP per hour
- **Security Headers**: XSS protection, HSTS, CSP, X-Frame-Options
- **Webhook Verification**: HMAC SHA-256 signature validation
- **Generic Auth Errors**: Prevents user enumeration attacks
- **Password Masking**: All password fields use type="password"
- **Row Level Security**: Supabase RLS on all tables
- **Server-side Secrets**: All API keys in `process.env` only
- **Input Validation**: File type, size, and content validation
- **HIPAA Compliance**: Encryption at rest and in transit

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm
- Supabase account
- Razorpay account
- Anthropic API key
- LlamaParse API key
- Lob API key (for Tier 2 mailing)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd medadvocate

# Install dependencies
pnpm install

# Copy environment variables
cp .env.local.example .env.local

# Fill in your API keys in .env.local
```

### Database Setup

1. Create a new Supabase project
2. Run the SQL schema in `supabase-schema.sql` in the Supabase SQL Editor
3. Enable email authentication in Supabase Auth settings
4. Update `.env.local` with your Supabase URL and keys

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret

# Anthropic (Claude)
ANTHROPIC_API_KEY=your_anthropic_api_key

# LlamaParse OCR
LLAMAPARSE_API_KEY=your_llamaparse_api_key

# Lob (USPS Mailing)
LOB_API_KEY=your_lob_api_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Running Locally

```bash
# Development
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

### Razorpay Webhook Setup

1. Go to Razorpay Dashboard > Webhooks
2. Add webhook URL: `https://your-domain.com/api/razorpay/webhook`
3. Select event: `payment.captured`
4. Copy the webhook secret to `RAZORPAY_WEBHOOK_SECRET`

## Project Structure

```
medadvocate/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── upload/route.ts          # OCR processing
│   │   │   ├── razorpay/
│   │   │   │   ├── order/route.ts       # Create payment order
│   │   │   │   └── webhook/route.ts     # Payment verification
│   │   │   └── fulfill/route.ts         # Appeal generation + mailing
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── callback/route.ts
│   │   ├── dashboard/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── hipaa/page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx                     # Home page
│   │   └── globals.css
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── FileUpload.tsx
│   │   ├── CheckoutModal.tsx
│   │   ├── DashboardClient.tsx
│   │   └── SkeletonLoader.tsx
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   └── server.ts
│   │   ├── rate-limiter.ts
│   │   └── types.ts
│   └── middleware.ts                    # Auth + Security headers
├── supabase-schema.sql                  # Database schema
├── next.config.ts                       # Security headers config
├── .env.local.example
└── package.json
```

## API Endpoints

### POST `/api/upload`
- **Purpose**: Upload medical bill for OCR processing
- **Rate Limit**: 3 requests/IP/hour
- **Input**: Multipart form data with file
- **Output**: Claim ID, denial code, OCR text, confidence score
- **Auto-bailout**: Returns error if OCR confidence < 80%

### POST `/api/razorpay/order`
- **Purpose**: Create Razorpay payment order
- **Auth**: Required
- **Input**: `{ claimId, tier, amount }`
- **Output**: `{ orderId, amount, currency }`

### POST `/api/razorpay/webhook`
- **Purpose**: Handle payment confirmation
- **Security**: HMAC SHA-256 signature verification
- **Triggers**: Fulfillment loop on `payment.captured`

### POST `/api/fulfill`
- **Purpose**: Generate appeal letter and handle mailing
- **Steps**:
  1. Generate appeal with Claude AI
  2. Convert to PDF
  3. Upload to Supabase Storage
  4. (Tier 2) Send via Lob USPS Certified Mail
  5. Update claim status

## Pricing Tiers

| Tier | Price | Includes |
|------|-------|----------|
| Tier 1 | $29 | AI-drafted legal appeal PDF download |
| Tier 2 | $89 | Everything in Tier 1 + USPS Certified Mailing |

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
pnpm i -g vercel

# Deploy
vercel --prod
```

Set all environment variables in the Vercel dashboard under Project Settings > Environment Variables.

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

## License

Proprietary — All rights reserved.
