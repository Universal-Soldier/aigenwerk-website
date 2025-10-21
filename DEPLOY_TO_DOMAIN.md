# Quick Start: Deploy to aigenwerk.com in 5 Minutes

## The Easiest Path to Your Live Domain

---

## What You Need:
1. ✅ GitHub Account (free at github.com)
2. ✅ Vercel Account (free at vercel.com)
3. ✅ aigenwerk.com domain (already registered)
4. ✅ Your Anthropic API Key (from .env.local)

---

## Step-by-Step (Copy & Paste)

### **1. Push Code to GitHub** (2 minutes)

```bash
cd /Users/nicolaihaas/aigenwerk-website

# Initialize git (if needed)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Aigenwerk website - complete with images and chatbot"

# Create a new repository on GitHub.com first, then:
git remote add origin https://github.com/YOUR_USERNAME/aigenwerk-website.git
git branch -M main
git push -u origin main
```

### **2. Deploy to Vercel** (1 minute)

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Paste: `https://github.com/YOUR_USERNAME/aigenwerk-website.git`
4. Click "Import"
5. In "Environment Variables" section:
   - Name: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...` (from your .env.local)
6. Click "Deploy"
7. Wait 2-3 minutes for build to complete
8. You'll get a temporary URL like: `aigenwerk-website.vercel.app`

### **3. Connect Your Domain** (2 minutes)

1. In Vercel project, go to "Settings" → "Domains"
2. Click "Add Domain"
3. Type: `aigenwerk.com`
4. Copy the DNS records shown by Vercel
5. Go to your domain registrar (GoDaddy, Namecheap, etc.)
6. Paste the DNS records
7. Wait 15-30 minutes (DNS propagation)
8. **Done!** Your site is live at aigenwerk.com

---

## Video Reference (If needed)

Search YouTube for: "Deploy Next.js to Vercel and custom domain"

---

## What Happens After Deployment:

✅ Your website is live at https://aigenwerk.com
✅ Chatbot is fully functional
✅ All images are displaying
✅ SSL certificate is automatic
✅ Email inquiries go to your contact form
✅ Future updates: Just `git push` and Vercel auto-deploys!

---

## Verify Everything Works:

1. Visit https://aigenwerk.com in browser
2. Check Hero section loads with image
3. Click on a service to test modals
4. Open chatbot and ask a question
5. Try contact form
6. Test on mobile device

---

## Your API Key (Keep Safe!)

Your Anthropic API Key is now stored securely in Vercel:
- Only Vercel servers can access it
- Never exposed to browsers
- Can be rotated anytime in Vercel settings

---

## Need Help?

| Issue | Solution |
|-------|----------|
| Domain not working | Wait 48 hours for DNS, check registrar DNS settings |
| Chatbot silent | Verify API key in Vercel environment variables |
| Images missing | Check Vercel build logs for errors |
| Site slow | Give it 5 minutes after first deployment |

---

## Next Steps:

Once live, consider:
- ✅ Monitor analytics in Vercel dashboard
- ✅ Set up error tracking (optional)
- ✅ Add Google Analytics (optional)
- ✅ Collect customer feedback
- ✅ Iterate based on user data

---

**You're all set! Your Aigenwerk website is ready to convert customers.** 🎉

Questions? Check DEPLOYMENT_GUIDE.md for detailed info.
