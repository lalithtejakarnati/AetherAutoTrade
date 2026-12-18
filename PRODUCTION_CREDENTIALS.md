# Production Credentials Required for Aether Auto Trade

## Overview

This document lists all environment variables that must be configured for production deployment. The application uses a **graceful degradation pattern** — all credentials are optional during development, but specific adapters will fail at runtime if their required credentials are missing.

## Enquiry Flow Adapters

The `/api/enquiry` endpoint supports 4 submission adapters. **At least one must be enabled via `ENQUIRY_ADAPTERS`** for production.

### Adapter Selection (`ENQUIRY_ADAPTERS`)

| Variable | Description | Default |
|----------|-------------|---------|
| `ENQUIRY_ADAPTERS` | Comma-separated list of adapters to attempt in order | `LOG` |

**Valid values:** `EMAIL`, `WEBHOOK`, `DATABASE`, `LOG`

**Example:** `ENQUIRY_ADAPTERS=EMAIL,WEBHOOK,LOG` — tries email first, then webhook, then log (always succeeds).

---

### 1. Email Adapter (`submitViaEmail`)

**Required for:** Sending enquiry emails via transactional email API (SendGrid, Resend, Mailgun, etc.)

| Variable | Description | Example |
|----------|-------------|---------|
| `ENQUIRY_EMAIL_TO` | Recipient email address for enquiries | `enquiries@aetherautotrade.com` |
| `ENQUIRY_EMAIL_FROM` | Sender email address (must be verified in email provider) | `noreply@aetherautotrade.com` |
| `EMAIL_API_URL` | Email provider API endpoint | `https://api.resend.com/emails` or `https://api.sendgrid.com/v3/mail/send` |
| `EMAIL_API_KEY` | API key for email provider | `re_123...` or `SG.xxx...` |

**Behavior if missing:** Adapter throws error → next adapter in `ENQUIRY_ADAPTERS` is tried

---

### 2. Webhook Adapter (`submitViaWebhook`)

**Required for:** Forwarding enquiries to external systems (CRM, Slack, Zapier, Make, custom webhook endpoints)

| Variable | Description | Example |
|----------|-------------|---------|
| `ENQUIRY_WEBHOOK_URL` | Target webhook endpoint URL | `https://hooks.slack.com/services/xxx` or `https://your-crm.com/webhook/enquiry` |
| `ENQUIRY_WEBHOOK_SECRET` | Secret for HMAC-SHA256 signature verification (sent as `X-Webhook-Signature` header) | `whsec_abc123...` |

**Security:** Payloads include `X-Webhook-Signature` header when secret is configured. The receiver should verify this signature.

**Behavior if missing:** Adapter throws error → next adapter in `ENQUIRY_ADAPTERS` is tried

---

### 3. Database Adapter (`submitViaDatabase`)

**Required for:** Persisting enquiries to Supabase/PostgreSQL

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | `https://xyz.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (bypasses RLS) | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` |

**Schema Required:**
```sql
CREATE TABLE enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT NOT NULL,
  enquiry_type TEXT NOT NULL CHECK (enquiry_type IN ('import','export','general')),
  vehicle_details TEXT,
  message TEXT NOT NULL,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  status TEXT DEFAULT 'new' CHECK (status IN ('new','contacted','quoted','closed')),
  metadata JSONB
);
```

**Behavior if missing:** Adapter throws error → next adapter in `ENQUIRY_ADAPTERS` is tried

---

### 4. Log Adapter (`submitViaLog`) — **Always Available**

**Required for:** None — structured JSON logging to stdout for log aggregation (Datadog, Splunk, CloudWatch, etc.)

**Output Format:**
```json
{
  "level": "info",
  "source": "enquiry-api",
  "reference": "AETHER-MXA0T2N2-VQ9K",
  "enquiryType": "import",
  "name": "John Smith",
  "email": "john@example.com",
  "country": "GB",
  "submittedAt": "2026-12-05T06:17:25.409Z"
}
```

**Note:** This adapter never fails and is the recommended fallback. Always include `LOG` in `ENQUIRY_ADAPTERS`.

---

## Company Configuration (Optional but Recommended)

Located in `src/data/company.ts` — controls contact info display across the site.

| Variable | Description | Fallback |
|----------|-------------|----------|
| `NEXT_PUBLIC_COMPANY_NAME` | Company display name | `"Aether Auto Trade"` |
| `NEXT_PUBLIC_COMPANY_EMAIL` | Contact email | Empty → hidden |
| `NEXT_PUBLIC_COMPANY_PHONE` | Contact phone | Empty → hidden |
| `NEXT_PUBLIC_COMPANY_WHATSAPP` | WhatsApp number (E.164 format) | Empty → hidden |
| `NEXT_PUBLIC_COMPANY_LOCATION` | Physical address | Empty → "to be confirmed" |
| `NEXT_PUBLIC_COMPANY_SOCIAL` | JSON array of social links | `[]` → hidden |

**Example:**
```bash
NEXT_PUBLIC_COMPANY_NAME="Aether Auto Trade"
NEXT_PUBLIC_COMPANY_EMAIL="hello@aetherautotrade.com"
NEXT_PUBLIC_COMPANY_PHONE="+44 20 7123 4567"
NEXT_PUBLIC_COMPANY_WHATSAPP="+447700900123"
NEXT_PUBLIC_COMPANY_LOCATION="123 Mayfair, London W1J 9AB, UK"
NEXT_PUBLIC_COMPANY_SOCIAL='[{"label":"LinkedIn","url":"https://linkedin.com/company/aetherautotrade"},{"label":"Instagram","url":"https://instagram.com/aetherautotrade"}]'
```

---

## Rate Limiting Configuration (Optional)

| Variable | Description | Default |
|----------|-------------|---------|
| `ENQUIRY_RATE_LIMIT_MAX` | Max requests per window | `5` |
| `ENQUIRY_RATE_LIMIT_WINDOW_MS` | Window in milliseconds | `3600000` (1 hour) |

---

## Deployment Checklist

### Minimum Viable Production (at least one adapter)

- [ ] **Email Adapter** configured (recommended for most deployments)
  - [ ] `ENQUIRY_EMAIL_TO`
  - [ ] `ENQUIRY_EMAIL_FROM`
  - [ ] `EMAIL_API_URL`
  - [ ] `EMAIL_API_KEY`
  - [ ] Test: Send test enquiry → verify email received

### Recommended Production (redundancy)

- [ ] **Webhook Adapter** configured (for CRM/Slack integration)
  - [ ] `ENQUIRY_WEBHOOK_URL`
  - [ ] `ENQUIRY_WEBHOOK_SECRET`
  - [ ] Test: Send test enquiry → verify webhook received + signature valid

- [ ] **Database Adapter** configured (for persistent record-keeping)
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] Supabase table created with schema above
  - [ ] Test: Send test enquiry → verify row inserted

- [ ] **Log Adapter** verified (always works)
  - [ ] Log aggregation pipeline configured to parse JSON logs
  - [ ] Alert on `enquiry_submitted` events

### Company Configuration

- [ ] `NEXT_PUBLIC_COMPANY_EMAIL` set
- [ ] `NEXT_PUBLIC_COMPANY_PHONE` set (if applicable)
- [ ] `NEXT_PUBLIC_COMPANY_WHATSAPP` set (if applicable)
- [ ] `NEXT_PUBLIC_COMPANY_LOCATION` set
- [ ] `NEXT_PUBLIC_COMPANY_SOCIAL` set
- [ ] Verify footer/contact page display correctly

---

## Testing Production Configuration

```bash
# Test valid submission
curl -X POST https://your-domain.com/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+1 555 000 0000",
    "country": "US",
    "enquiryType": "import",
    "vehicleDetails": "2023 Porsche 911 GT3",
    "message": "Test enquiry from production deployment verification."
  }'

# Expected: {"success":true,"data":{"reference":"AETHER-...","submittedAt":"..."}}

# Test validation
curl -X POST https://your-domain.com/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{"name":"","email":"invalid","country":"","enquiryType":"invalid","message":""}'

# Expected: {"success":false,"error":"Validation failed: ..."}

# Test rate limit (adjust count based on ENQUIRY_RATE_LIMIT_MAX)
for i in {1..6}; do
  curl -s -X POST https://your-domain.com/api/enquiry \
    -H "Content-Type: application/json" \
    -d '{"name":"Test","email":"test@example.com","country":"US","enquiryType":"general","message":"Rate limit test"}'
  echo ""
done

# Expected: First N succeed, then "Rate limit exceeded"
```

---

## Security Notes

1. **Never commit credentials** — Use platform secret management (Vercel Environment Variables, AWS Secrets Manager, etc.)
2. **Rotate keys regularly** — Especially `EMAIL_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ENQUIRY_WEBHOOK_SECRET`
3. **Use least privilege** — Service role key bypasses RLS; ensure database policies are correct
4. **Validate webhook signatures** — Always verify `X-Enquiry-Signature` header in your webhook receiver
5. **Monitor rate limit hits** — Alert on repeated 429 responses (potential abuse)

---

## Local Development

Create `.env.local` with any subset for testing:

```bash
# Optional: test email adapter locally
ENQUIRY_EMAIL_TO=test@example.com
ENQUIRY_EMAIL_FROM=test@example.com
EMAIL_API_URL=https://api.resend.com/emails
EMAIL_API_KEY=re_test_key

# Optional: test webhook locally (use ngrok/webhook.site)
ENQUIRY_WEBHOOK_URL=https://webhook.site/your-id
ENQUIRY_WEBHOOK_SECRET=test_secret

# Optional: test database locally
NEXT_PUBLIC_SUPABASE_URL=https://local.supabase.co
SUPABASE_SERVICE_ROLE_KEY=local_service_role_key
```

**Note:** The app works fully in development without ANY credentials — the Log Adapter always succeeds.