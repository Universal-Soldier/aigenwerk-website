# Backend Setup Guide - Email & Form Integration

## Overview

Your Aigenwerk website now has a complete backend with:
- ✅ Contact form API endpoint (`/api/contact`)
- ✅ Email sending capabilities (nodemailer)
- ✅ Form validation (client & server-side)
- ✅ Automatic confirmation emails to users
- ✅ Admin notification emails
- ✅ Inquiry forms in service modals
- ✅ All buttons connected and functional

---

## What's Been Implemented

### 1. **Backend API Endpoint** (`/app/api/contact/route.ts`)
- Receives form submissions from frontend
- Validates all data server-side
- Sends emails automatically
- Returns success/error responses

### 2. **Email System**
- Sends confirmation emails to users
- Sends admin notifications to you
- Professional HTML email templates
- Error handling and logging

### 3. **Frontend Forms**
- **ContactForm** - Main contact section
- **InquiryForm** - Quick inquiry in service modals
- Both connected to `/api/contact` endpoint

### 4. **All Buttons Connected**
- "Kontakt aufnehmen" → Scrolls to contact form
- "Zur Anfrage" (Services) → Opens inquiry form
- "Anfrage stellen" (ROI) → Opens inquiry form
- Phone button → Calls number
- All CTA buttons functional

---

## Email Configuration (3 Options)

### **Option 1: Gmail (Recommended - Free & Easy)**

Best for: Small businesses, starting out

#### Setup Steps:

1. **Enable 2-Factor Authentication on Gmail:**
   - Go to https://myaccount.google.com
   - Click "Security" in left menu
   - Enable "2-Step Verification"

2. **Create App Password:**
   - Go to https://myaccount.google.com/apppasswords
   - Device: "Windows Computer"
   - App: "Mail"
   - Google generates a 16-character password

3. **Update `.env.local`:**
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=xxxx xxxx xxxx xxxx   (the 16-char password)
   SMTP_FROM=noreply@aigenwerk.com
   ADMIN_EMAIL=your-email@gmail.com
   ```

4. **Test:**
   - Restart dev server: `npm run dev`
   - Fill contact form and submit
   - Check your email for confirmation

#### Limits:
- Free: 500 emails/day
- Good for small businesses

---

### **Option 2: SendGrid (Enterprise - More Reliable)**

Best for: Growing business, higher volume

#### Setup Steps:

1. **Create SendGrid Account:**
   - Go to https://sendgrid.com
   - Sign up (free tier available)
   - Verify email address

2. **Get SMTP Credentials:**
   - Dashboard → Settings → API Keys
   - Create new API Key
   - Copy credentials

3. **Update `.env.local`:**
   ```
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=apikey
   SMTP_PASSWORD=SG.xxxxx...
   SMTP_FROM=noreply@aigenwerk.com
   ADMIN_EMAIL=your-email@example.com
   ```

4. **Test:**
   - Restart dev server
   - Submit test form

#### Limits:
- Free tier: 100 emails/day
- Paid: Unlimited

---

### **Option 3: Brevo (formerly Sendinblue)**

Best for: Europe-based, GDPR compliant

#### Setup Steps:

1. **Create Brevo Account:**
   - Go to https://www.brevo.com
   - Sign up (free tier)
   - Verify email

2. **Get SMTP Credentials:**
   - Dashboard → SMTP & API
   - Copy SMTP credentials

3. **Update `.env.local`:**
   ```
   SMTP_HOST=smtp-relay.brevo.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@example.com
   SMTP_PASSWORD=your-brevo-password
   SMTP_FROM=noreply@aigenwerk.com
   ADMIN_EMAIL=your-email@example.com
   ```

4. **Test:**
   - Restart dev server
   - Submit test form

---

## Testing Your Email Setup

### Local Testing:

1. **Start dev server:**
   ```bash
   npm run dev
   ```

2. **Fill contact form:**
   - Navigate to http://localhost:3004
   - Scroll to "Kontakt aufnehmen"
   - Fill form completely
   - Click "Nachricht senden"

3. **Check results:**
   - Success message should appear
   - Check your email for confirmation
   - Check `ADMIN_EMAIL` for notification

4. **Troubleshooting:**
   ```
   ❌ Email not received?
   - Check SMTP credentials
   - Check spam folder
   - Check browser console for errors
   - Check server logs: npm run dev

   ❌ "Authentication failed"?
   - Gmail: Password not correct? Use 16-char app password
   - SendGrid: API key correct?
   - Brevo: Credentials copied exactly?
   ```

---

## Form Endpoints

### Contact Form
- **URL:** `/api/contact`
- **Method:** POST
- **Fields:**
  ```json
  {
    "name": "string (required)",
    "email": "string (required)",
    "companyName": "string",
    "companySize": "string",
    "location": "string",
    "interests": ["array of strings"],
    "message": "string (required)",
    "privacy": "boolean (required)"
  }
  ```

### Response
```json
{
  "success": true,
  "message": "Your message has been sent successfully..."
}
```

---

## Email Templates

### User Confirmation Email
- Shows submitted data
- Professional formatting
- Links to website
- Direct contact info

### Admin Notification Email
- Shows all user data
- Full message content
- Timestamp
- Direct action link

---

## Deployment Considerations

### When Deploying to Vercel:

1. **Add Environment Variables:**
   - Go to Vercel Dashboard
   - Project Settings → Environment Variables
   - Add all SMTP variables:
     - `SMTP_HOST`
     - `SMTP_PORT`
     - `SMTP_SECURE`
     - `SMTP_USER`
     - `SMTP_PASSWORD`
     - `SMTP_FROM`
     - `ADMIN_EMAIL`

2. **Re-deploy:**
   - Vercel auto-redeploys
   - Emails should work immediately

3. **Test in Production:**
   - Fill contact form on live site
   - Check both confirmation emails

---

## Button Connections Map

| Button | Action | Destination |
|--------|--------|-------------|
| "Jetzt starten" (Hero) | Scroll | #contact |
| "Mehr erfahren" (Hero) | Scroll | #services |
| "Kontakt aufnehmen" (Header) | Scroll | #contact |
| "Zu Anfrage" (Service modal) | Open form | InquiryForm |
| "Anfrage stellen" (ROI modal) | Open form | InquiryForm |
| "+49 176 63..." (Footer) | Call | tel:+4917663422583 |
| "Kostenlose Erstberatung" (FAQ) | Scroll | #contact |
| "Ihre Chance entdecken" (ROI) | Scroll | #contact |

---

## Database Integration (Optional)

Currently, emails are sent but not stored in database. To add database storage:

### Option 1: **Supabase** (Recommended - Free & Easy)
```typescript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!
)

// In API route:
await supabase
  .from('contacts')
  .insert([{
    name, email, message, ...
  }])
```

### Option 2: **MongoDB** (Popular)
```typescript
import { MongoClient } from 'mongodb'

const client = new MongoClient(process.env.MONGODB_URI!)
const db = client.db('aigenwerk')
await db.collection('contacts').insertOne({...})
```

### Option 3: **Firebase** (Google's Solution)
```typescript
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const db = getFirestore()
await addDoc(collection(db, 'contacts'), {...})
```

---

## Security Best Practices

✅ **Implemented:**
- Server-side validation
- Email validation
- PRIVACY field requirement (GDPR)
- No credentials in frontend
- SMTP over TLS

✅ **Recommended for Production:**
- Rate limiting on `/api/contact`
- CAPTCHA verification (reCAPTCHA)
- Log all submissions
- Monitor for spam
- Regular backups

---

## Monitoring & Troubleshooting

### Check Email Logs:
```bash
# Gmail
# Go to: https://myaccount.google.com/security-checkup

# SendGrid
# Dashboard → Email Activity

# Brevo
# Logs section in dashboard
```

### Common Issues:

| Issue | Solution |
|-------|----------|
| "Connection refused" | Check SMTP_HOST and SMTP_PORT |
| "Invalid credentials" | Verify password/API key |
| Emails in spam | Add to contacts, update From name |
| Slow sending | Normal - takes 2-5 seconds |
| Form says success but no email | Check SMTP settings first |

---

## Next Steps

1. **Choose email provider** (Gmail recommended for start)
2. **Get credentials** (follow setup above)
3. **Update `.env.local`** with credentials
4. **Restart server:** `npm run dev`
5. **Test locally** - fill and submit form
6. **Check inbox** - confirm/admin emails
7. **Deploy to Vercel** - add env variables
8. **Test in production** - fill form on live domain
9. **Monitor** - watch for form submissions and emails

---

## Support

### Email Provider Docs:
- Gmail: https://support.google.com/accounts/answer/185833
- SendGrid: https://docs.sendgrid.com/
- Brevo: https://help.brevo.com/

### Nodemailer Docs:
https://nodemailer.com/

### Next.js API Routes:
https://nextjs.org/docs/app/building-your-application/routing/route-handlers

---

**Your backend is complete! All forms are connected and ready to receive customer inquiries.** 🎉
