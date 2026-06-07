# Sachi Studio - Premium Wedding Photography & Videography

A premium, highly-responsive, and modern single-page website for Sachi Studio, located in Gopalganj, Bihar. Capturing love, emotions, and memories that last forever ("Shaadiyan, Jo Hamesha Jinda Rahein.").

## 🚀 Deployment to Vercel

This project is fully optimized and ready to deploy on **Vercel**!

### Option 1: Git Integration (Recommended)
1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Go to the [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New > Project**.
3. Import your repository.
4. Vercel will auto-detect the configuration and deploy your project automatically on every commit.

### Option 2: Vercel CLI (Quick Deploy)
If you have the Vercel CLI installed, you can deploy directly from your command line:
```bash
# Install Vercel CLI globally (if not already installed)
npm install -g vercel

# Deploy to Vercel
vercel
```

---

## 💻 Local Development

To run the project locally:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the local development server:**
   ```bash
   npm run dev
   ```
   This will start a local server (usually at `http://localhost:3000`) and serve the site with correct MIME types for images, CSS, and JS.

---

## 🛠️ Optimizations Included

- **`vercel.json`**: Added custom routing settings, clean URLs, security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, etc.), and aggressive Cache-Control headers for images, script, and styling assets.
- **`.gitignore`**: Created to keep local packages (`node_modules`), Vercel build cache (`.vercel`), and system files (`.DS_Store`) out of Git tracking.
- **`package.json`**: Set up simple development scripts to serve the static site locally with ease.
