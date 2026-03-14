# Gayathri Thangaraj - Developer Portfolio

A modern, production-ready developer portfolio website built with React, Vite, Tailwind CSS, and Framer Motion animations.

## 🌟 Features

- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Dark Theme** - Modern dark color scheme with gradient accents
- **Smooth Animations** - Framer Motion transitions and effects
- **Typing Animation** - Dynamic role/title display in hero section
- **Interactive Components** - Hover effects and smooth scrolling
- **Contact Form** - Functional contact form UI
- **Mobile Menu** - Hamburger menu for mobile devices
- **Performance Optimized** - Built with Vite for fast builds and HMR
- **Fully Responsive** - Mobile-first design approach

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **PostCSS & Autoprefixer** - CSS processing

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Sticky navigation bar
│   │   ├── Hero.jsx             # Hero section with typing animation
│   │   ├── About.jsx            # About section
│   │   ├── Skills.jsx           # Skills & expertise section
│   │   ├── Projects.jsx         # Project showcase
│   │   ├── Freelance.jsx        # Freelance services section
│   │   ├── Achievements.jsx     # Awards & achievements
│   │   ├── Contact.jsx          # Contact form section
│   │   └── Footer.jsx           # Footer with social links
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles
├── public/
│   └── vite.svg                 # Vite logo
├── index.html                   # HTML template
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project folder:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:3000`

## 📝 Available Scripts

### Development
```bash
npm run dev
```
Runs the app in development mode with hot module replacement (HMR).

### Build for Production
```bash
npm run build
```
Builds the app for production to the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```
Locally preview the production build.

## 🎨 Color Theme

The portfolio uses a modern dark theme with the following colors:

```css
Background:     #0f172a (Dark Blue)
Card:           #1e293b (Slate Blue)
Accent:         #3b82f6 (Blue)
Accent Light:   #60a5fa (Light Blue)
Text:           #ffffff (White)
```

These colors are configured in `tailwind.config.js` and can be customized.

## 📱 Responsive Breakpoints

The portfolio is fully responsive using Tailwind's breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ⚙️ Configuration

### Tailwind CSS
Edit `tailwind.config.js` to customize:
- Color scheme
- Typography
- Spacing
- Animations

### Vite
Edit `vite.config.js` to configure:
- Port (default: 3000)
- Build options
- Plugins

## 🚢 Deployment

### Deploy to Vercel
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel will auto-detect Vite and configure it
6. Click "Deploy"

### Deploy to Netlify
1. Build the project:
```bash
npm run build
```

2. Option A - Using Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

3. Option B - Use Netlify Web UI:
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site"
   - Choose "Deploy manually"
   - Drag and drop the `dist/` folder

### Deploy to GitHub Pages
1. Update `vite.config.js` with your repository name:
```javascript
export default defineConfig({
  base: '/repository-name/',
  ...
})
```

2. Build the project:
```bash
npm run build
```

3. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

4. Add deployment scripts to `package.json`:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

5. Deploy:
```bash
npm run deploy
```

## 🎯 Sections Overview

### 1. Navbar
- Sticky navigation with smooth scroll
- Mobile hamburger menu
- Active scroll detection
- Gradient logo

### 2. Hero Section
- Animated typing effect for roles
- Call-to-action buttons
- Profile image placeholder
- Floating animation

### 3. About
- Personal introduction
- Key areas of expertise
- What you do breakdown

### 4. Skills
- Programming languages with icons
- Web development tools
- AI & Data tools
- Additional skills badges

### 5. Projects
- Project cards with descriptions
- Tech stack display
- GitHub and Live Demo links
- Hover animations

### 6. Freelance Services
- Three service cards (Web Development, Presentations, Content Writing)
- Feature lists
- Call-to-action buttons

### 7. Achievements
- Award and achievement timeline
- Statistics overview
- Year and category labels

### 8. Contact
- Contact information cards (Email, Phone, LinkedIn, GitHub)
- Working contact form
- Form validation
- Success message

### 9. Footer
- Social media links
- Quick navigation
- Copyright information
- Scroll to top button

## 🎨 Customization

### Change Profile Information
Edit the text in each component file in the `src/components/` folder.

### Update Colors
Navigate to `tailwind.config.js` and modify the color theme:
```javascript
colors: {
  'dark-bg': '#0f172a',
  'dark-card': '#1e293b',
  'accent': '#3b82f6',
  'accent-light': '#60a5fa',
}
```

### Add Projects
Edit `src/components/Projects.jsx` and add new project objects to the array.

### Update Skills
Edit `src/components/Skills.jsx` and modify the `skillCategories` array.

### Add Social Links
Update the URLs in `src/components/Footer.jsx` and `src/components/Contact.jsx`.

## 📄 License

This portfolio is open source and available for personal use.

## 🤝 Support

For issues or questions, please create an issue in the repository.

## 📖 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [React Icons](https://react-icons.github.io/react-icons)

---

**Happy coding!** Feel free to customize this portfolio to match your personality and showcase your amazing work. 🚀
