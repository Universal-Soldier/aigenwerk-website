# Aigenwerk Website - Deployment Guide

## Connecting to aigenwerk.com Domain

This guide will help you connect your Aigenwerk website to the aigenwerk.com domain and deploy it to production.

---

## Step 1: Choose a Hosting Provider

Popular options for Next.js applications:

### **Option A: Vercel (Recommended - Easiest)**
- **Platform**: Vercel (Made by the creators of Next.js)
- **Cost**: Free tier available, paid plans from $20/month
- **Setup Time**: 5 minutes
- **Link**: https://vercel.com

**Why Vercel is best:**
- Automatic deployments from GitHub
- Zero-config deployment for Next.js
- Built-in image optimization
- Global CDN for fast loading
- Environmental variables management
- Free SSL certificate

### **Option B: AWS Amplify**
- **Platform**: Amazon Web Services
- **Cost**: Pay-as-you-go, typically $10-50/month
- **Setup Time**: 15 minutes
- **Link**: https://aws.amazon.com/amplify

### **Option C: Netlify**
- **Platform**: Netlify
- **Cost**: Free tier with limitations, paid from $19/month
- **Setup Time**: 10 minutes
- **Link**: https://www.netlify.com

---

## Deployment Steps (Using Vercel - Recommended)

### **Step 1: Prepare Your Repository**

```bash
# Initialize git repository (if not already done)
cd /Users/nicolaihaas/aigenwerk-website
git init
git add .
git commit -m "Initial commit: Complete Aigenwerk website with images and chatbot"

# Add to GitHub (create repo at github.com first)
git remote add origin https://github.com/YOUR_USERNAME/aigenwerk-website.git
git branch -M main
git push -u origin main
```

### **Step 2: Deploy to Vercel**

1. Go to https://vercel.com
2. Click "Sign Up" and choose "Continue with GitHub"
3. Authorize Vercel to access your GitHub account
4. Click "New Project"
5. Select the `aigenwerk-website` repository
6. Configure settings:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
7. Add Environment Variables:
   - Name: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-api03-...` (your API key from `.env.local`)
8. Click "Deploy"

Vercel will build and deploy your site automatically!

---

## Step 3: Connect aigenwerk.com Domain

### **Step 3a: Check Your Domain Registrar**

Where did you register aigenwerk.com? Common registrars:
- GoDaddy
- Namecheap
- Domain.com
- Google Domains

### **Step 3b: Add Domain to Vercel**

1. In Vercel Dashboard, go to your project
2. Click "Settings" → "Domains"
3. Click "Add Domain"
4. Enter: `aigenwerk.com`
5. Vercel will show you the DNS records to add

### **Step 3c: Update DNS Records at Your Registrar**

Example (follow Vercel's specific instructions):

**For GoDaddy:**
1. Log in to GoDaddy
2. Go to "My Domains"
3. Select aigenwerk.com
4. Click "DNS"
5. Update these records:
   - **A Record**: Points to Vercel's IP
   - **CNAME Record**: For www subdomain

**For Namecheap:**
1. Log in to Namecheap
2. Click "Manage" next to aigenwerk.com
3. Go to "Advanced DNS"
4. Update DNS records as shown in Vercel dashboard

### **Step 3d: Verify Domain Connection**

- In Vercel, click "Verify"
- DNS propagation takes 5-48 hours (usually 15-30 minutes)
- Once verified, your site will be live at https://aigenwerk.com

---

## Environment Variables Setup

Before deploying, make sure these are configured in Vercel:

1. Go to Project Settings → Environment Variables
2. Add:

```
ANTHROPIC_API_KEY=sk-ant-api03-...
```

Your chatbot will automatically use this API key in production.

---

## Testing After Deployment

Once deployed to aigenwerk.com, test:

- ✅ Homepage loads with images
- ✅ Hero section displays correctly
- ✅ Services section shows all 4 services
- ✅ Chatbot opens and responds
- ✅ Images load quickly
- ✅ Mobile responsive design works
- ✅ Contact form works
- ✅ All navigation links function

---

## Production Checklist

Before going live:

- [ ] All images are loading
- [ ] Chatbot API key is configured
- [ ] Contact form submission works
- [ ] Mobile design is responsive
- [ ] Page load speed is acceptable
- [ ] SSL certificate is valid (should be automatic)
- [ ] Meta tags are correct
- [ ] 404 page is configured
- [ ] No console errors
- [ ] Links to social media updated (if applicable)

---

## Troubleshooting

### **Chatbot not responding after deployment:**
1. Check Environment Variables in Vercel
2. Verify `ANTHROPIC_API_KEY` is set correctly
3. Check browser console for errors (F12)
4. Verify API key is still valid

### **Images not loading:**
1. Check that `/public/images/` folder is included
2. Verify image file names are correct
3. Check for 404 errors in browser console
4. Clear browser cache (Ctrl+F5)

### **Domain not working:**
1. DNS changes can take up to 48 hours
2. Clear your DNS cache: `sudo dscacheutil -flushcache`
3. Check Vercel dashboard for DNS record status
4. Verify DNS records match Vercel's requirements

### **Slow performance:**
1. Check Vercel Analytics for bottlenecks
2. Enable Image Optimization in Vercel
3. Check Network tab in browser DevTools
4. Consider upgrading Vercel plan

---

## Scaling & Monitoring

After going live:

### **Monitor Performance:**
- Use Vercel Analytics dashboard
- Set up error tracking (Sentry.io)
- Monitor API usage at Anthropic console

### **Handle Growth:**
- Vercel automatically scales
- No additional configuration needed
- Upgrade plan if hitting limits

### **Update Content:**
1. Make changes locally
2. `git commit` and `git push`
3. Vercel automatically redeploys (within 1 minute)

---

## Useful Commands

```bash
# Test locally before deploying
npm run dev                    # Runs on localhost:3000

# Build for production
npm run build                  # Creates optimized build

# Test production build locally
npm run build && npm start     # Runs production build locally

# Check for errors
npm run lint                   # Run linter
npm run type-check            # Check TypeScript types
```

---

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Anthropic API Docs**: https://docs.anthropic.com
- **Domain Setup Help**: Contact your domain registrar

---

## Questions?

If you need help:
1. Check Vercel documentation
2. Review deployment logs in Vercel dashboard
3. Check browser console for errors
4. Verify all environment variables are set

Your Aigenwerk website is production-ready! 🚀
