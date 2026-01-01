# Vercel Deployment Guide - Habit Tracker 2026

## Pre-Deployment Checklist

✅ **Code Cleanup**
- [x] Removed all debug console.log statements
- [x] Mobile responsiveness verified
- [x] Calendar view working correctly
- [x] Streak calculations functioning

---

## Step 1: Prepare Your MongoDB Database

### Option A: MongoDB Atlas (Recommended for Production)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or sign in
3. Create a new cluster (Free tier is sufficient)
4. Click "Connect" on your cluster
5. Whitelist all IP addresses: `0.0.0.0/0` (for Vercel's dynamic IPs)
6. Create a database user with a strong password
7. Copy your connection string - it will look like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/<dbname>?retryWrites=true&w=majority
   ```

### Option B: Keep Local MongoDB (Not Recommended)
- You'll need to expose your local MongoDB to the internet (complex and insecure)
- **Strongly recommend using MongoDB Atlas instead**

---

## Step 2: Push Your Code to GitHub

```bash
# Initialize git if you haven't already
git init

# Add all files
git add .

# Commit
git commit -m "Ready for Vercel deployment"

# Create a new repository on GitHub, then:
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/tracker2026.git
git push -u origin main
```

---

## Step 3: Deploy to Vercel

1. **Go to [Vercel](https://vercel.com)**
2. **Sign up/Login** with your GitHub account
3. **Click "Add New Project"**
4. **Import your GitHub repository** (tracker2026)
5. Vercel will auto-detect Next.js settings

---

## Step 4: Configure Environment Variables in Vercel

In your Vercel project settings, add these environment variables:

### Required Variables:

```bash
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/tracker2026?retryWrites=true&w=majority

# NextAuth Configuration
AUTH_SECRET=<generate-a-new-secret>
NEXTAUTH_URL=https://your-app-name.vercel.app

# Google OAuth (Optional - leave empty if not using)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# GitHub OAuth (Optional - leave empty if not using)
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

### Generate AUTH_SECRET:
Run this command locally:
```bash
npx auth secret
```
Copy the generated secret and paste it in Vercel

---

## Step 5: Deploy!

1. Click **"Deploy"** in Vercel
2. Wait 2-3 minutes for the build to complete
3. Vercel will give you a URL like: `https://tracker2026.vercel.app`

---

## Step 6: Post-Deployment Testing

Visit your deployed app and test:

- [ ] **Sign up** with email/password
- [ ] **Create a habit**
- [ ] **Mark habit as complete**
- [ ] **Check dashboard** - streak shows correctly
- [ ] **Check analytics** - calendar shows your completion
- [ ] **Test on mobile** - responsive layout works
- [ ] **Weekly chart** displays data
- [ ] **Stats cards** show correct numbers

---

## Step 7: Set Up Custom Domain (Optional)

1. In Vercel project → **Settings** → **Domains**
2. Add your custom domain (e.g., `habits.yourdomain.com`)
3. Follow Vercel's DNS configuration instructions
4. Update `NEXTAUTH_URL` to your custom domain

---

## Troubleshooting

### Build Fails
- Check Vercel build logs for errors
- Ensure all dependencies are in `package.json`
- Verify your MongoDB connection string is correct

### Can't Connect to Database
- Check MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- Verify database user credentials
- Ensure `MONGODB_URI` is correct in Vercel environment variables

### Authentication Not Working
- Verify `AUTH_SECRET` is set
- Check `NEXTAUTH_URL` matches your deployed URL
- Make sure it starts with `https://`

### Images/Assets Not Loading
- Next.js Image Optimization works automatically on Vercel
- No additional configuration needed

---

## Important Notes

⚠️ **Database Migration**: Your local data will NOT automatically transfer to MongoDB Atlas. You'll start with a fresh database on deployment.

🔒 **Security**: 
- Never commit `.env.local` to git
- Use strong passwords for MongoDB users
- Keep `AUTH_SECRET` secure

📱 **Mobile Testing**: 
- Test on real devices, not just desktop responsive mode
- Verify all touch targets are easily clickable

---

## Updating Your Deployed App

After making changes locally:

```bash
git add .
git commit -m "Your update description"
git push
```

Vercel will automatically detect the push and redeploy! 🚀

---

## Quick Commands Reference

```bash
# Local development
npm run dev

# Build for production (test locally)
npm run build

# Start production server locally
npm start

# Generate new auth secret
npx auth secret
```

---

## Support Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [NextAuth.js Docs](https://next-auth.js.org/)

---

Good luck with your deployment! 🎉
