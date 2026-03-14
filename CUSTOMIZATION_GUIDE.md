# Portfolio Customization Guide

This guide will help you quickly customize your portfolio with your own information.

## 📝 Essential Updates

### 1. Update Personal Information

#### Hero Section (`src/components/Hero.jsx`)
```javascript
// Update the name (currently: Gayathri Thangaraj)
<span className="gradient-text">Your Name</span>

// Update the roles (adjust the array)
const roles = ['Your Role 1', 'Your Role 2', 'Your Role 3']
```

#### About Section (`src/components/About.jsx`)
```javascript
// Update description
<p className="text-lg text-gray-300 leading-relaxed mb-6">
  Your custom about text here...
</p>
```

### 2. Update Projects (`src/components/Projects.jsx`)

Replace the projects array:

```javascript
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Your project description',
    tech: ['React', 'Node.js', 'MongoDB'],
    techIcons: [FaReact, null, null],
    image: '🚀',
    github: 'https://github.com/yourusername/repo',
    demo: 'https://your-demo-url.com',
  },
  // Add more projects
]
```

### 3. Update Skills (`src/components/Skills.jsx`)

```javascript
const skillCategories = [
  {
    title: 'Your Category',
    skills: [
      { name: 'Skill 1', icon: FaJava, color: 'from-red-500 to-orange-500' },
      { name: 'Skill 2', icon: FaPython, color: 'from-blue-500 to-yellow-500' },
      // Add more skills
    ],
  },
]
```

### 4. Update Contact Information (`src/components/Contact.jsx`)

```javascript
const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'your@email.com',           // Update email
    link: 'mailto:your@email.com',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+91 (555) 000-0000',        // Update phone
    link: 'tel:+915550000000',
    color: 'from-blue-500 to-cyan-500',
  },
  // Update social links
]
```

### 5. Update Footer (`src/components/Footer.jsx`)

```javascript
const socialLinks = [
  {
    icon: FiGithub,
    label: 'GitHub',
    url: 'https://github.com/yourusername',  // Your GitHub
    color: 'hover:text-gray-400',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/yourusername',  // Your LinkedIn
    color: 'hover:text-blue-400',
  },
  // Update Fiverr link
]
```

### 6. Update Achievements (`src/components/Achievements.jsx`)

```javascript
const achievements = [
  {
    id: 1,
    title: 'Your Award Title',
    year: '2024',
    description: 'Award description',
    category: 'Award',
    icon: FiAward,
  },
  // Add more achievements
]
```

---

## 🎨 Customize Colors & Theme

### Update Main Colors (`tailwind.config.js`)

```javascript
theme: {
  extend: {
    colors: {
      'dark-bg': '#0f172a',        // Dark background
      'dark-card': '#1e293b',       // Card background
      'accent': '#3b82f6',          // Primary accent
      'accent-light': '#60a5fa',    // Light accent
    },
  },
}
```

### Suggested Color Schemes

**Ocean Blue** (Current):
```javascript
'dark-bg': '#0f172a',
'dark-card': '#1e293b',
'accent': '#3b82f6',
'accent-light': '#60a5fa',
```

**Purple Theme**:
```javascript
'dark-bg': '#1a0933',
'dark-card': '#2d1b4e',
'accent': '#a78bfa',
'accent-light': '#c4b5fd',
```

**Neon Green**:
```javascript
'dark-bg': '#0f1419',
'dark-card': '#1a2332',
'accent': '#10b981',
'accent-light': '#34d399',
```

**Sunset Orange**:
```javascript
'dark-bg': '#1c0f0a',
'dark-card': '#3d1810',
'accent': '#f97316',
'accent-light': '#fb923c',
```

---

## 🖼️ Add Profile Image

### Replace Emoji Placeholder

1. **Prepare your image**:
   - Size: 400x400px recommended
   - Format: PNG, JPG, or WebP
   - Max 500KB

2. **Save to public folder**:
   ```
   public/profile.jpg
   ```

3. **Update Hero.jsx**:
   ```javascript
   // Replace emoji section with image
   <div className="absolute inset-0 bg-gradient-to-br from-dark-card to-dark-bg border-2 border-accent/30 rounded-2xl flex items-center justify-center overflow-hidden">
     <img 
       src="/profile.jpg" 
       alt="Profile" 
       className="w-full h-full object-cover"
     />
   </div>
   ```

---

## 🔧 Enable Contact Form

### Option 1: Formspree (Easiest)

1. **Sign up** at [formspree.io](https://formspree.io)
2. **Create new form**
3. **Get form endpoint**: `https://formspree.io/f/YOUR_FORM_ID`
4. **Update Contact.jsx**:
   ```javascript
   const handleSubmit = async (e) => {
     e.preventDefault()
     try {
       const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(formData),
       })
       if (response.ok) {
         setSubmitted(true)
         setFormData({ name: '', email: '', subject: '', message: '' })
       }
     } catch (error) {
       console.error('Form error:', error)
     }
   }
   ```

### Option 2: EmailJS (More Control)

1. **Install**:
   ```bash
   npm install @emailjs/browser
   ```

2. **Sign up** at [emailjs.com](https://emailjs.com)

3. **Get credentials**: Service ID, Template ID, Public Key

4. **Update Contact.jsx**:
   ```javascript
   import emailjs from '@emailjs/browser'

   useEffect(() => {
     emailjs.init('YOUR_PUBLIC_KEY')
   }, [])

   const handleSubmit = (e) => {
     e.preventDefault()
     emailjs
       .send('SERVICE_ID', 'TEMPLATE_ID', formData)
       .then(() => {
         setSubmitted(true)
         setFormData({ name: '', email: '', subject: '', message: '' })
       })
       .catch((error) => console.error('Error:', error))
   }
   ```

---

## 📱 Update Meta Information

### Update `index.html`

```html
<title>Your Name - Developer Portfolio</title>
<meta name="description" content="Your portfolio description here">
<meta name="author" content="Your Name">
<meta name="keywords" content="developer, react, portfolio">
```

### Add Favicon

1. **Create or download favicon** (16x16, 32x32, 64x64 px)
2. **Save to public folder**: `public/favicon.ico`
3. **Update index.html**:
   ```html
   <link rel="icon" type="image/x-icon" href="/favicon.ico" />
   ```

---

## 🚀 Add New Sections

### Create New Component Template

Create `src/components/NewSection.jsx`:

```javascript
import { motion } from 'framer-motion'

const NewSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="newsection" className="py-20 px-4 bg-dark-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Section Title <span className="gradient-text">Highlight</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Your content here */}
        </motion.div>
      </div>
    </section>
  )
}

export default NewSection
```

### Add to App.jsx

```javascript
import NewSection from './components/NewSection'

function App() {
  return (
    <div className="bg-dark-bg text-white overflow-x-hidden">
      <Navbar scrolled={scrolled} />
      <main>
        {/* ... existing sections ... */}
        <NewSection />  {/* Add here */}
      </main>
      <Footer />
    </div>
  )
}
```

---

## 📊 Add Analytics

### Google Analytics

1. **Get Measurement ID** from [analytics.google.com](https://analytics.google.com)

2. **Add to index.html**:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-YOUR_ID');
   </script>
   ```

---

## ⚡ Performance Tips

### Optimize Images
```bash
npm install imagemin imagemin-mozjpeg imagemin-pngquant
```

### Code Splitting
Vite handles this automatically, but you can manually split:
```javascript
const HeavyComponent = React.lazy(() => import('./Heavy'))
```

### Remove Unused CSS
Tailwind automatically purges unused styles in production.

---

## 🔒 Protect Your Email

Don't hardcode email in contact form. Use:
1. Formspree (recommended)
2. Backend API
3. Environment variables

---

## 🧪 Testing Checklist

- [ ] Test on mobile (iPhone, Android)
- [ ] Test on tablet (iPad)
- [ ] Test on desktop
- [ ] Test all links work
- [ ] Test contact form
- [ ] Test smooth scrolling
- [ ] Test animations in Firefox and Chrome
- [ ] Run `npm run build` successfully
- [ ] Run `npm run preview` and test
- [ ] Check performance: [pagespeed.web.dev](https://pagespeed.web.dev)
- [ ] Check accessibility: [wave.webaim.org](https://wave.webaim.org)

---

## 🎯 SEO Optimization

1. **Meta descriptions**: Unique for each page
2. **Heading hierarchy**: Use H1, H2 properly
3. **Alt text**: Add to all images
4. **Keywords**: Include relevant keywords naturally
5. **Open Graph**: Add social media preview
6. **Structured data**: Add JSON-LD schema

### Add to index.html
```html
<meta name="theme-color" content="#3b82f6">
<meta property="og:type" content="website">
<meta property="og:url" content="https://yourportfolio.com">
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:description" content="Your description">
<meta name="twitter:card" content="summary_large_image">
```

---

## 💰 Monetization Options

1. **Freelance services** - List on Fiverr, Upwork
2. **Affiliates** - Link to tools you use
3. **Sponsorships** - Paid features in projects
4. **Consulting** - Add consultation booking

---

## 📞 Support

Need help?
1. Check the main README.md
2. Check DEPLOYMENT_GUIDE.md
3. Visit component files directly
4. Check Vite docs: [vitejs.dev](https://vitejs.dev)
5. Check Tailwind docs: [tailwindcss.com](https://tailwindcss.com)

---

**Happy customizing! 🎨**
