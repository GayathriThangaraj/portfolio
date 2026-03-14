# 📸 How to Upload Your Profile Photo

## Quick Guide: 3 Simple Steps

### Step 1: Prepare Your Photo
- **Size**: 500x500px or 400x400px (square is best)
- **Format**: JPG, PNG, or WebP
- **File Size**: Under 500KB (use [TinyPNG.com](https://tinypng.com/) to compress)
- **Quality**: High resolution, professional photo
- **Tip**: Use a solid background or blurred background photo

### Step 2: Upload Photo to Project
**Option A: Using File Explorer (Easiest)**
1. Open Windows File Explorer
2. Navigate to: `D:\portfolio\public\`
3. Paste/drag your photo file here
4. Rename to: `profile.jpg` or `profile.png`

**Option B: Using VS Code**
1. In VS Code, right-click on `public/` folder
2. Click "Open in Explorer"
3. Paste your image file
4. Rename to `profile.jpg`

### Step 3: Update Hero.jsx
Edit `src/components/Hero.jsx` and find the profile image section (around line 130):

**Original (emoji placeholder):**
```javascript
<div className="absolute inset-0 bg-gradient-to-br from-dark-card to-dark-bg border-2 border-accent/30 rounded-2xl flex items-center justify-center overflow-hidden">
  <div className="text-center">
    <div className="text-6xl mb-4">👩‍💻</div>
    <p className="text-gray-400">Profile Image</p>
  </div>
</div>
```

**Replace with your photo:**
```javascript
<div className="absolute inset-0 bg-gradient-to-br from-dark-card to-dark-bg border-2 border-accent/30 rounded-2xl flex items-center justify-center overflow-hidden">
  <img 
    src="/profile.jpg" 
    alt="Gayathri Thangaraj - Developer" 
    className="w-full h-full object-cover"
  />
</div>
```

**Save the file** → Changes appear instantly!

---

## 📁 File Structure
```
portfolio/
├── public/
│   ├── vite.svg
│   └── profile.jpg  ← Add your photo here
└── src/
    └── components/
        └── Hero.jsx  ← Update this file
```

---

## 🎨 Photo Tips for Best Results

### What Works Well:
✅ Professional headshot  
✅ Clear face visible  
✅ Good lighting  
✅ Solid or slightly blurred background  
✅ Business casual or formal attire  

### What to Avoid:
❌ Very blurry photos  
❌ Too many people in the photo  
❌ Sunglasses or hat covering face  
❌ Cluttered background  
❌ Very oversaturated colors  

### Free Professional Photo Options:
- Take a selfie with good lighting (window light works great)
- Use [Unsplash.com](https://unsplash.com) for free professional photos (search "developer headshot")
- Use [Pexels.com](https://pexels.com) (same, free photos)
- Ask a friend to take a photo
- Use AI photo generators like [Avatar.ai](https://www.avatar.ai/)

---

## 🔄 Supported Image Formats

| Format | Quality | File Size | Recommended |
|--------|---------|-----------|-------------|
| **JPG** | Good | Small | ✅ Best |
| **PNG** | Excellent | Medium | ✅ Good |
| **WebP** | Excellent | Smallest | ✅ Modern |
| **GIF** | Low | Medium | ❌ Not for headshot |

---

## 🚀 Optimize Your Photo

### Using Free Tools:

**1. Resize Image:**
- [Pixlr.com](https://pixlr.com) - Free online editor
- Download → Right-click → Properties → Shows size
- Use Paint (built-in Windows) to resize

**2. Compress Image:**
- [TinyPNG.com](https://tinypng.com/) - Drag & drop
- Reduces file size without quality loss
- Recommended before upload

**3. Edit Photo:**
- [Canva.com](https://canva.com) - Free online editor
- Add circle frame if desired
- Adjust brightness/contrast

---

## 🎯 Step-by-Step Video Alternative

Since file upload is different per OS, here's the safest method:

### Windows File Explorer Method:
1. **Open File Explorer** (Win+E)
2. **Paste address bar**: `D:\portfolio\public`
3. **Press Enter**
4. **Drag your photo** into this folder
5. **Rename to**: `profile.jpg`
6. **Done!** Check your browser

---

## ⚠️ Troubleshooting

### Photo not showing?
**Check:**
1. File is in `public/` folder (not `src/`)
2. Filename matches in Hero.jsx (`profile.jpg` or `profile.png`)
3. Browser cache cleared (Ctrl+Shift+Delete)
4. Dev server restarted

**Fix:**
```bash
# Stop dev server (Ctrl+C)
# Start again
npm run dev
```

### Image looks stretched?
The code uses `object-cover` which crops to fit. Use a square image for best results.

### File too large/slow?
Use [TinyPNG.com](https://tinypng.com/) to compress:
- 2MB → 500KB (no quality loss)
- Free and unlimited

### Wrong aspect ratio?
Use square images (400x400 or 500x500 pixels):
- [Pixlr.com](https://pixlr.com) - Free resize
- Right-click image → Properties to check size

---

## 💡 Pro Tips

1. **Multiple Photos?**
   - Keep one as `profile.jpg` for Hero section
   - Add more in Gallery section if you build one

2. **Want a Circular Image?**
   - Current code: Rounded corners
   - To make circle: Change `rounded-2xl` to `rounded-full`

3. **Add Image with Border?**
   - Already has border-2 border-accent/30
   - Looks professional!

4. **Animated Profile?**
   - Portrait already has float animation
   - Moves up/down smoothly

5. **Different Photo for Different Sections?**
   - Can add photos to other sections too
   - Use same method in any component

---

## 🎬 Example Complete Code

Here's what Hero.jsx should look like:

```javascript
<div className="relative w-full h-full flex items-center justify-center">
  <motion.div
    animate={{ y: [0, -20, 0] }}
    transition={{ duration: 4, repeat: Infinity }}
    className="relative w-72 h-72 md:w-96 md:h-96"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-light rounded-2xl opacity-20 blur-2xl"></div>
    <div className="absolute inset-0 bg-gradient-to-br from-dark-card to-dark-bg border-2 border-accent/30 rounded-2xl flex items-center justify-center overflow-hidden">
      <img 
        src="/profile.jpg" 
        alt="Gayathri Thangaraj" 
        className="w-full h-full object-cover"
      />
    </div>
  </motion.div>
</div>
```

---

## 🎯 Quick Checklist

- [ ] Photo ready and compressed
- [ ] Saved to `D:\portfolio\public\` 
- [ ] Renamed to `profile.jpg` or `profile.png`
- [ ] Updated `Hero.jsx` with correct filename
- [ ] Dev server restarted
- [ ] Photo appears in browser
- [ ] Looks professional and clear

---

## 📚 Next Steps

1. ✅ Add photo as described above
2. ✅ Update your name in Hero section
3. ✅ Customize projects and skills
4. ✅ Deploy to Vercel/Netlify
5. ✅ Share your portfolio!

---

**That's it! You now have a professional website with your photo.** 🎉

For more help, check **CUSTOMIZATION_GUIDE.md** or **README.md**.
