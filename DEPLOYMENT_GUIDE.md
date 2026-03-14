# Gayathri Thangaraj Portfolio - Deployment Guide

## 📋 Overview

This guide covers how to deploy your portfolio to production using various hosting platforms. The portfolio is built with Vite and React, making it lightweight and fast.

---

## 🚀 Quick Deployment Commands

### Build the Project
```bash
npm run build
```

This creates a production-optimized build in the `dist/` folder.

### Preview Build Locally
```bash
npm run preview
```

This starts a local server to preview the production build.

---

## ☁️ Deployment Platforms

### Option 1: Vercel (Recommended - Easiest)

**Vercel is the creator of Next.js and has first-class Vite support.**

#### Steps:

1. **Push code to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Click "Sign up" or "Log in"
   - Connect your GitHub account

3. **Import Project**:
   - Click "New Project"
   - Select your repository
   - Vercel will auto-detect Vite configuration
   - Click "Deploy"

4. **That's it!** 🎉
   - Your site will be live at `your-name.vercel.app`
   - Every git push automatically deploys

#### Custom Domain:
1. Go to project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS setup instructions

---

### Option 2: Netlify (Fast & Simple)

**Netlify offers excellent Vite support and easy CLI deployment.**

#### Method A: Web UI (Easiest)

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Go to Netlify**:
   - Visit [netlify.com](https://netlify.com)
   - Click "Sign up" or "Log in"
   - Click "Sites"

3. **Deploy**:
   - Click "Add new site"
   - Select "Deploy manually"
   - Drag and drop the `dist/` folder
   - Your site is live!

#### Method B: CLI (Recommended for updates)

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login**:
   ```bash
   netlify login
   ```

3. **Deploy**:
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

#### Method C: GitHub Integration

1. **Push code to GitHub**
2. **Go to Netlify and "New site from Git"**
3. **Select your repository**
4. **Netlify will auto-configure**:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. **Deploy!**

#### Custom Domain:
1. Go to site settings
2. Click "Domain settings"
3. Add custom domain
4. Update DNS records

---

### Option 3: GitHub Pages (Free)

**Great for portfolio - free hosting directly from GitHub.**

#### Steps:

1. **Update `vite.config.js`**:
   ```javascript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   export default defineConfig({
     base: '/repository-name/', // Replace with your repo name
     plugins: [react()],
   })
   ```

2. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Update `package.json`**:
   ```json
   {
     "scripts": {
       "dev": "vite",
       "build": "vite build",
       "preview": "vite preview",
       "deploy": "npm run build && gh-pages -d dist",
       "deploy:clean": "gh-pages -d dist --dotfiles"
     },
     "homepage": "https://yourusername.github.io/repository-name"
   }
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**:
   - Go to repository Settings
   - Click "Pages"
   - Select "Deploy from a branch"
   - Branch: `gh-pages`, Folder: `/ (root)`
   - Save

6. **Your site is live at**: `https://yourusername.github.io/repository-name`

#### Custom Domain on GitHub Pages:
1. Add CNAME file in the `public/` folder
2. Content: `your-domain.com`
3. Update DNS records to point to GitHub Pages
4. Go to repo Settings > Pages > Custom domain
5. Enter your domain

---

### Option 4: AWS S3 + CloudFront

**For advanced users - scalable and cost-effective.**

#### Prerequisites:
- AWS account
- AWS CLI installed and configured

#### Steps:

1. **Create S3 bucket**:
   ```bash
   aws s3 mb s3://gayathri-portfolio --region us-east-1
   ```

2. **Build project**:
   ```bash
   npm run build
   ```

3. **Upload to S3**:
   ```bash
   aws s3 sync dist/ s3://gayathri-portfolio/
   ```

4. **Configure S3 for website hosting**:
   - Go to AWS S3 Console
   - Select bucket
   - Properties > Static website hosting
   - Enable hosting
   - Index document: `index.html`
   - Error document: `index.html`

5. **Create CloudFront distribution**:
   - Go to CloudFront Console
   - Create distribution
   - Origin domain: your S3 endpoint
   - Default cache behavior: Allow GET, HEAD
   - Create distribution

6. **Your site is live at**: CloudFront URL

#### Automated Deployment Script:
```bash
#!/bin/bash
npm run build
aws s3 sync dist/ s3://gayathri-portfolio/ --delete
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

---

### Option 5: Cloudflare Pages

**Fast, global CDN with free tier.**

#### Steps:

1. **Push code to GitHub**

2. **Go to Cloudflare**:
   - Visit [pages.cloudflare.com](https://pages.cloudflare.com)
   - Click "Create a project"
   - Connect GitHub

3. **Select repository**

4. **Configure build**:
   - Framework: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`

5. **Deploy!**
   - Cloudflare auto-detects configuration
   - Your site is live

#### Custom Domain:
- Go to project settings
- Click "Domains"
- Point domain to Cloudflare

---

## 🔧 Environment Variables

Create a `.env.local` file for local development:

```env
VITE_API_URL=https://api.example.com
```

Access in code:
```javascript
const API_URL = import.meta.env.VITE_API_URL
```

For production, set environment variables in your hosting platform's dashboard.

---

## ✅ Pre-Deployment Checklist

Before deploying to production:

- [ ] Update all contact links (email, phone, LinkedIn, GitHub, Fiverr)
- [ ] Replace profile image with actual photo
- [ ] Update project links and descriptions
- [ ] Update skills and achievements
- [ ] Test contact form (integrate with email service if needed)
- [ ] Check all external links work
- [ ] Test responsive design on mobile
- [ ] Optimize images
- [ ] Run `npm run build` successfully
- [ ] Test production build locally with `npm run preview`
- [ ] Update meta tags in `index.html`
- [ ] Verify no console errors

---

## 🎯 Optimization Tips

### Image Optimization
1. **Convert images to WebP format**
2. **Use optimized sizes** (max 1MB per image)
3. **Lazy load images** if needed

### Code Splitting
Vite automatically code-splits your project.

### Minification
Vite minifies bundle by default in production.

### Caching
- Set cache headers for assets
- Use cache busting with Vite's asset hashing

### Monitoring
Add Google Analytics:
```javascript
// src/main.jsx
import { useEffect } from 'react'

function trackPageView() {
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  gtag('config', 'GA_ID');
}

useEffect(trackPageView, [])
```

---

## 📧 Contact Form Integration

To make the contact form functional, integrate with an email service:

### Option 1: Formspree
1. Sign up at [formspree.io](https://formspree.io)
2. Create form and get endpoint
3. Update form action in `Contact.jsx`

### Option 2: EmailJS
```bash
npm install @emailjs/browser
```

```javascript
import emailjs from '@emailjs/browser'

const handleSubmit = (e) => {
  e.preventDefault()
  emailjs.send('SERVICE_ID', 'TEMPLATE_ID', formData)
}
```

### Option 3: Backend API
Host a simple backend (Node.js, Python) to handle emails.

---

## 🔐 Security

- [ ] Use HTTPS (all platforms provide)
- [ ] Don't expose API keys in frontend code
- [ ] Use environment variables for sensitive data
- [ ] Enable security headers
- [ ] Keep dependencies updated: `npm audit fix`

---

## 📊 Performance Metrics

After deployment, check:
- **PageSpeed Insights**: [pagespeed.web.dev](https://pagespeed.web.dev)
- **Lighthouse**: Built into Chrome DevTools
- **GTmetrix**: [gtmetrix.com](https://gtmetrix.com)

---

## 🆘 Troubleshooting

### Build fails
```bash
npm install
npm cache clean --force
npm run build
```

### Blank page after deployment
- Check browser console for errors
- Verify `base` is correct in `vite.config.js`
- Clear browser cache (Ctrl+Shift+Delete)

### Contact form not working
- Check form integration
- Verify email service credentials
- Check browser console for errors

### Performance issues
- Minimize bundle size
- Optimize images
- Enable gzip compression
- Use CDN

---

## 📱 Domain Registration

Popular domain registrars:
- [Namecheap](https://namecheap.com)
- [GoDaddy](https://godaddy.com)
- [Cloudflare](https://cloudflare.com)
- [Google Domains](https://domains.google)

---

## 🎉 Success!

Your portfolio is now live and accessible to the world!

### Next Steps:
1. Share your portfolio URL on LinkedIn
2. Add your portfolio to job applications
3. Share on social media
4. Keep it updated with new projects
5. Monitor analytics and feedback

---

## 📚 Additional Resources

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [GitHub Pages Documentation](https://pages.github.com)

---

**Happy deploying! 🚀**
