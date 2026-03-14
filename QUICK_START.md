# 🚀 Quick Start Guide

Get your portfolio up and running in minutes!

## Installation (One-time setup)

```bash
cd portfolio
npm install
```

## Running the Project

### Development Mode (Hot reload)
```bash
npm run dev
```
- Opens at `http://localhost:3000`
- Changes update instantly

### Production Build
```bash
npm run build
```
- Creates optimized `dist/` folder
- Ready for deployment

### Preview Production Build
```bash
npm run preview
```
- Test production build locally

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/           # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx           # Main hero section
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx       # Update your projects here
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── index.html                # HTML template
├── package.json              # Dependencies
├── vite.config.js            # Vite config
├── tailwind.config.js        # Tailwind config
└── README.md                 # Full documentation
```

## ⚡ Quick Customization

### 1. Update Your Name (Hero Section)
**File**: `src/components/Hero.jsx`
```javascript
// Change "Gayathri Thangaraj" to your name
```

### 2. Add Your Projects
**File**: `src/components/Projects.jsx`
```javascript
// Edit the projects array
const projects = [
  {
    id: 1,
    title: 'Your Project',
    description: 'Description',
    tech: ['React', 'Node.js'],
    github: 'your-github-link',
    demo: 'your-demo-link',
  },
]
```

### 3. Update Contact Info
**File**: `src/components/Contact.jsx`
```javascript
// Update email, phone, LinkedIn, GitHub
```

### 4. Change Colors
**File**: `tailwind.config.js`
```javascript
colors: {
  'accent': '#3b82f6', // Change from blue to your color
}
```

## 🎨 Component Overview

| Component | Purpose | File |
|-----------|---------|------|
| **Navbar** | Navigation bar | `Navbar.jsx` |
| **Hero** | Main intro section | `Hero.jsx` |
| **About** | About you | `About.jsx` |
| **Skills** | Your skills | `Skills.jsx` |
| **Projects** | Your work | `Projects.jsx` |
| **Freelance** | Services offered | `Freelance.jsx` |
| **Achievements** | Awards & achievements | `Achievements.jsx` |
| **Contact** | Contact form | `Contact.jsx` |
| **Footer** | Footer with links | `Footer.jsx` |

## 🌐 Deployment (Quick Links)

### Easiest: Vercel
```bash
# Push to GitHub
git push

# Go to vercel.com → Import repository
# Done! Live at your-name.vercel.app
```

### Also Easy: Netlify
```bash
npm run build
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Free: GitHub Pages
```bash
npm install --save-dev gh-pages
# Add deploy script to package.json
npm run deploy
```

👉 See **DEPLOYMENT_GUIDE.md** for detailed steps

## 🛠️ Useful Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm install` | Install dependencies |
| `npm install package-name` | Add new package |
| `npm audit fix` | Fix security issues |

## 📚 Documentation Files

- **README.md** - Complete documentation
- **DEPLOYMENT_GUIDE.md** - How to deploy
- **CUSTOMIZATION_GUIDE.md** - How to customize
- **This file** - Quick reference

## 🎯 Next Steps

1. ✅ Install: `npm install`
2. ✅ Run: `npm run dev`
3. ✅ Customize: Edit `src/components/` files
4. ✅ Test: Review in browser
5. ✅ Deploy: Follow DEPLOYMENT_GUIDE.md

## ⚠️ Common Issues

### Port 3000 already in use
```bash
# Use different port
npm run dev -- --port 3001
```

### Dependencies won't install
```bash
npm cache clean --force
npm install
```

### Build fails
```bash
npm install
npm run build
```

## 💡 Tips

- **Save files** → Changes appear instantly (HMR)
- **Ctrl+K+C** in VS Code → Comment code
- **F12** → Open DevTools to debug
- **Tailwind** → Use className utilities (no CSS files needed)
- **Framer Motion** → Already imported in components

## 🚀 You're Ready!

Start customizing and deploy your portfolio today! 

**Questions?** Check the docs or read component comments.

---

**Happy coding!** ✨
