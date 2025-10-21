# Aigenwerk Website - Vercel Deployment & Domain Connection Guide

## Overview
This guide will walk you through deploying your Next.js website to Vercel and connecting your domain `aigenwerk.com`.

**Total time: ~15 minutes**

---

## Step 1: Create a GitHub Repository (Required for Vercel)

Vercel deploys from GitHub, so we need to push your code there first.

### 1.1 - Create GitHub Account (if you don't have one)
- Go to https://github.com
- Click "Sign up"
- Create account with your email

### 1.2 - Create a New Repository on GitHub
1. After logging in, click the `+` icon in top right corner
2. Click "New repository"
3. Name it: `aigenwerk-website`
4. Description: "Aigenwerk AI Consulting Website"
5. Choose "Public" (free tier)
6. Click "Create repository"

### 1.3 - Push Your Code to GitHub

Run these commands in your terminal:

```bash
cd /Users/nicolaihaas/aigenwerk-website

# Initialize git if not already done
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Aigenwerk website with chatbot, forms, and email integration"

# Add GitHub as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/aigenwerk-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** When prompted for password, GitHub now uses personal access tokens instead. Create one at: https://github.com/settings/tokens
- Click "Generate new token (classic)"
- Select scopes: `repo`
- Copy and paste as password when prompted

---

## Step 2: Deploy to Vercel

### 2.1 - Create Vercel Account
1. Go to https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your GitHub account
5. Fill in your details

### 2.2 - Deploy Your Repository
1. After signup, you'll see "New Project" button
2. Click "Add New..." → "Project"
3. Import your GitHub repository: `aigenwerk-website`
4. Click "Import"

### 2.3 - Configure Environment Variables
1. You'll see "Configure Project" screen
2. Look for "Environment Variables" section
3. Add these variables:

```
ANTHROPIC_API_KEY = sk-ant-api03-...  (your actual key from https://console.anthropic.com/)
SENDGRID_API_KEY = SG.xxxxxxxxxxxxx  (your actual key from https://sendgrid.com/settings/api_keys)
SMTP_FROM = noreply@aigenwerk.com
ADMIN_EMAIL = info@aigenwerk.com
```

**IMPORTANT:**
- Copy these values from your `.env.local` file
- The keys will be encrypted on Vercel
- Never share these keys publicly

4. Click "Deploy"

### 2.4 - Wait for Deployment
- Vercel will build and deploy your site
- Takes 2-3 minutes
- You'll see a success message when done
- Your site will be live at: `https://aigenwerk-website.vercel.app`

---

## Step 3: Connect Your Domain (aigenwerk.com)

### 3.1 - Add Domain to Vercel
1. Go to your Vercel project dashboard
2. Click "Settings" tab
3. Click "Domains" in left menu
4. Click "Add" or "Add Domain"
5. Enter your domain: `aigenwerk.com`
6. Click "Add"

### 3.2 - Update DNS Settings (GoDaddy to Vercel)

You'll see DNS configuration options. Vercel gives you two choices:

**Option A: Nameservers (Recommended - Easier)**
1. Vercel shows 4 nameservers to use
2. Copy them
3. Go to GoDaddy: https://godaddy.com
4. Sign in to your account
5. Find your domain `aigenwerk.com`
6. Click "DNS" or "Manage DNS"
7. Find "Nameservers" section
8. Replace old nameservers with Vercel's 4 nameservers
9. Save changes

**Option B: CNAME Records (Alternative)**
If Option A doesn't work:
1. Vercel shows you CNAME records
2. Go to GoDaddy DNS settings
3. Add the CNAME records Vercel provides
4. Save

### 3.3 - Wait for DNS Propagation
- DNS changes take 5-48 hours to fully propagate
- You can check status at: https://whatsmydns.net
- Search for your domain `aigenwerk.com`

### 3.4 - Enable HTTPS
1. Go back to Vercel Settings → Domains
2. Your domain should show "Valid Configuration"
3. Vercel automatically provisions SSL certificate
4. Enable automatic redirects from `www` to non-www if desired

---

## Step 4: Verify Everything Works

### 4.1 - Visit Your Live Website
1. Once DNS is propagated, visit: https://aigenwerk.com
2. Check that:
   - ✅ Website loads correctly
   - ✅ All pages visible
   - ✅ Images load
   - ✅ Chatbot works

### 4.2 - Test Contact Forms
1. Fill out contact form
2. Verify:
   - ✅ Success message appears
   - ✅ You receive confirmation email
   - ✅ info@aigenwerk.com receives notification

### 4.3 - Test Service Inquiry Forms
1. Click on a service
2. Click "Get Quote" or "Learn More"
3. Fill out quick inquiry form
4. Verify emails are received

---

## Step 5: Troubleshooting

### Problem: Domain shows "Invalid Configuration"
**Solution:**
- Check that nameservers were updated correctly in GoDaddy
- Wait 24 hours for DNS propagation
- Vercel might auto-verify after propagation

### Problem: Website shows 404 or Error
**Solution:**
- Check Vercel deployment logs
- Go to Vercel → Deployments tab
- Click latest deployment to see build logs
- Check for errors in build output

### Problem: Emails not sending
**Solution:**
- Verify SendGrid API key is correct in Vercel environment variables
- Check SendGrid account has credits
- Go to SendGrid dashboard to verify API activity

### Problem: Email goes to spam
**Solution:**
- SendGrid free tier has email reputation
- Consider warming up sender domain
- Add SPF and DKIM records in GoDaddy DNS (advanced)

---

## Step 6: Continuous Deployment Setup

After initial deployment, any time you push code to GitHub:

1. Vercel automatically detects changes
2. Rebuilds your website
3. Deploys new version
4. Takes 2-3 minutes

**To update your site in the future:**
```bash
# Make your changes locally
git add .
git commit -m "Your changes here"
git push origin main
# Vercel automatically deploys!
```

---

## Important Notes

### `.env.local` - LOCAL DEVELOPMENT ONLY
- This file is in `.gitignore` (not pushed to GitHub)
- Vercel uses different environment variables
- Never commit API keys to GitHub

### Your Vercel Project URLs
- **Preview deployment**: `https://aigenwerk-website.vercel.app`
- **Production domain**: `https://aigenwerk.com` (after DNS setup)

### Monitoring & Analytics
- Vercel provides free analytics
- Go to Vercel dashboard → Analytics
- Monitor page performance, traffic

---

## Next Steps After Deployment

1. **Monitor your forms** - Check that contact submissions are working
2. **Test mobile** - Verify website looks good on phones
3. **Enable analytics** - Track visitor behavior (Vercel provides free analytics)
4. **Set up email forwarding** - Ensure info@aigenwerk.com is properly configured

---

## Quick Reference Commands

```bash
# Check git status
git status

# Add all changes
git add .

# Commit
git commit -m "Your message"

# Push to GitHub (triggers Vercel deploy)
git push origin main

# Check local build (to test before pushing)
npm run build
```

---

## Questions?

If you get stuck on any step, let me know:
1. Which step you're on
2. What error message you see
3. A screenshot if possible

You've got this! 🚀
