# GoDaddy Email SMTP Setup for info@aigenwerk.com

## Step 1: Get Your SMTP Credentials from GoDaddy

### Follow These Steps:

1. **Go to GoDaddy Dashboard:**
   - https://www.godaddy.com/
   - Sign in to your account
   - Click on "Hosting" or "Email" depending on what you see

2. **Find Your Email Settings:**
   - Look for "Email Accounts" or "Manage Email"
   - Find "info@aigenwerk.com"
   - Click on it to manage

3. **Look for "Email Settings" or "SMTP":**
   - You should see something like:
     - IMAP Server: (hostname)
     - SMTP Server: (hostname)
     - SMTP Port: 587 or 465
     - Username: info@aigenwerk.com
     - Password: (your email password)

4. **Common GoDaddy SMTP Details:**
   - SMTP Host: `smtp.secureserver.net` (most common)
   - SMTP Port: `465` or `587`
   - SMTP User: `info@aigenwerk.com`
   - SMTP Password: (your email password)

5. **Take a Screenshot or Write Down:**
   - SMTP_HOST: _______________
   - SMTP_PORT: _______________
   - SMTP_USER: _______________
   - SMTP_PASSWORD: _______________

---

## Step 2: Verify Your Credentials

If you can't find the exact settings, here are the GoDaddy standard settings:

**For GoDaddy Managed WordPress or Standard Hosting:**

```
SMTP_HOST=smtp.secureserver.net
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@aigenwerk.com
SMTP_PASSWORD=your-email-password
SMTP_FROM=info@aigenwerk.com
ADMIN_EMAIL=info@aigenwerk.com
```

OR

```
SMTP_HOST=smtp.secureserver.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=info@aigenwerk.com
SMTP_PASSWORD=your-email-password
SMTP_FROM=info@aigenwerk.com
ADMIN_EMAIL=info@aigenwerk.com
```

---

## Step 3: Alternative - Check GoDaddy Help

If you're stuck, GoDaddy has this info in their control panel:

1. Go to https://godaddy.com
2. Sign in
3. Click your username → My Products
4. Find your domain
5. Click "Manage" next to Email
6. Look for "Email Settings" or gear icon
7. Click on info@aigenwerk.com
8. Look for SMTP/IMAP settings

---

## Step 4: Common Issues

**Issue: Can't find SMTP settings**
- Try going directly to: https://account.godaddy.com/
- Look for "Email" in the left menu
- Find info@aigenwerk.com and click it

**Issue: Password not working**
- Use your actual email password (not account password)
- Some hosts show password in control panel
- Check if special characters need escaping

**Issue: Port 465 vs 587**
- 465: Usually with SMTP_SECURE=true
- 587: Usually with SMTP_SECURE=false
- Try both if one doesn't work

---

## Step 5: Once You Have Credentials

1. **Tell me these 5 things:**
   - SMTP_HOST: ?
   - SMTP_PORT: ?
   - SMTP_USER: ?
   - SMTP_PASSWORD: ?
   - SMTP_SECURE: true or false?

2. **I will:**
   - Update `.env.local` with your credentials
   - Update `.env.example` for reference
   - Test locally
   - Verify emails send to info@aigenwerk.com

---

## Help Finding It

**Option A: Check Your Email Client Settings**
- If you have Outlook/Thunderbird configured:
  - Settings → Outgoing (SMTP) Server
  - Copy those settings

**Option B: Call GoDaddy Support**
- Phone: 1-480-505-8877
- They can give you exact SMTP settings in 2 minutes

**Option C: Check GoDaddy Email Setup Page**
- Usually on welcome email from GoDaddy
- Might have SMTP settings listed

---

## Next: Tell Me Your Credentials

Once you find these 5 pieces of information, reply with:

```
SMTP_HOST: [your-smtp-host]
SMTP_PORT: [your-port]
SMTP_USER: info@aigenwerk.com
SMTP_PASSWORD: [your-password]
SMTP_SECURE: [true or false]
```

I'll immediately:
1. Update your `.env.local`
2. Modify the API endpoint
3. Test locally with Gmail first to verify, then switch to your GoDaddy email
4. Verify everything works

**It will take 5 minutes total!** ✅
