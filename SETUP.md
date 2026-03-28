# 🚀 SETUP INSTRUCTIONS - RENÉE-MARIE WEBSITE

## ✅ What Has Been Created

All files for a complete Next.js React website have been created in:
```
/Users/evrensia/PROJECT/RM NEW - VSCODE/
```

**Total Files Created: 24**
- 6 Config files (package.json, tsconfig.json, tailwind.config.ts, etc.)
- 1 Theme context (ThemeContext.tsx)
- 3 UI components (Button, Card, ThemeToggle)
- 2 Layout components (Header, Footer)
- 4 Section components (Hero, Introduction, Services, CTA)
- 6 Page files (homepage, about, hypnose, contact, formations, infos-pratiques)
- 2 Style files (layout.tsx, globals.css)
- Plus: README, .gitignore, and public/images folder

## 📋 STEP-BY-STEP SETUP

### Step 1: Copy Your Images
Copy these files from your `images/` folder to `public/images/`:
```
/Users/evrensia/PROJECT/RM NEW - VSCODE/public/images/
├── profilerennemarie.jpeg    (REQUIRED - hero & about page)
├── f1.jpeg                   (featured image)
├── f2.jpeg                   (featured image)
├── richard-bandler.png       (optional - hypnose page)
└── penelope-vasseur.jpeg     (optional)
```

**Command (if you have terminal available):**
```bash
cp /Users/evrensia/PROJECT/RM\ NEW\ -\ VSCODE/images/* \
   /Users/evrensia/PROJECT/RM\ NEW\ -\ VSCODE/public/images/
```

### Step 2: Install Dependencies
```bash
cd "/Users/evrensia/PROJECT/RM NEW - VSCODE"
npm install
```

**What this does:**
- Downloads all required packages (React, Next.js, Tailwind, Framer Motion, etc.)
- Creates `node_modules` folder
- Creates `package-lock.json`

⏱️ **Time: 2-5 minutes** (depends on internet speed)

### Step 3: Run Development Server
```bash
npm run dev
```

**Expected output:**
```
> rm-hypnose@0.1.0 dev
> next dev

  ▲ Next.js 14.0.0
  
  Local:    http://localhost:3000
```

### Step 4: View the Website
Open your browser and visit:
```
http://localhost:3000
```

✨ **You should see the beautiful homepage!**

## 🎨 What You'll See

### Pages Available Now:
1. **http://localhost:3000/** - Homepage (with hero, services, CTA)
2. **http://localhost:3000/qui-suis-je** - About page
3. **http://localhost:3000/hypnose** - Hypnosis tools overview
4. **http://localhost:3000/contact** - Contact form
5. **http://localhost:3000/formations** - Training page
6. **http://localhost:3000/infos-pratiques** - Practical information

### Features to Test:
- ✅ Theme toggle (Sun/Moon button in top right)
- ✅ Responsive design (resize browser to test mobile)
- ✅ Smooth animations (scroll down to see)
- ✅ Hover effects on cards
- ✅ Navigation links
- ✅ Contact form (submits to console for now)

## 🔧 Customization

### Change Text Content
Edit page files directly:
```
src/app/page.tsx              # Homepage text
src/app/qui-suis-je/page.tsx  # About page text
src/app/contact/page.tsx      # Contact page text
```

### Change Colors
Edit `tailwind.config.ts` - search for `colors:` section:
```typescript
primary: "#6b38d4",          // Purple
secondary: "#006b5f",        // Teal
tertiary: "#825100",         // Gold
```

### Change Fonts
Edit `src/app/layout.tsx` - Google Fonts URL, or edit `tailwind.config.ts` - fontFamily section

### Add/Remove Pages
1. Create new folder: `src/app/new-page/`
2. Create `page.tsx` inside it
3. Update Header navigation in `src/components/layout/Header.tsx`

## 📈 Next Features to Add

### Priority 1 (This Week):
- [ ] Copy all images to public/images/
- [ ] Test all pages and links
- [ ] Enable email form (use Formspree)
- [ ] Add Blog pages
- [ ] Create Testimonials page

### Priority 2 (Next):
- [ ] Add Booking system (Calendly embed)
- [ ] Create all 12 Hypnose tool pages
- [ ] Add blog articles (14 total)
- [ ] SEO optimization
- [ ] Google Analytics

### Priority 3:
- [ ] Deploy to Netlify
- [ ] Setup custom domain
- [ ] Monitor performance

## 🚀 Deployment to Netlify

When ready to go live:

### Option 1: GitHub + Netlify (Recommended)
1. Create GitHub repo
2. Push code to GitHub
3. Connect to Netlify (auto-deploys on push)

**Commands:**
```bash
git init
git add .
git commit -m "Initial website build"
git remote add origin https://github.com/YOUR_USERNAME/rm-hypnose.git
git push -u origin main
```

### Option 2: Direct Netlify Deploy
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod
```

## ❓ Common Issues & Solutions

**Issue: Port 3000 already in use**
```bash
# Use different port
npm run dev -- -p 3001
```

**Issue: Images not showing**
- Check image path starts with `/images/`
- Verify file exists in `public/images/`
- Check browser console for errors (F12 → Console)

**Issue: Styles look wrong**
```bash
# Rebuild Tailwind
rm -rf .next
npm run build
npm run dev
```

**Issue: Module not found errors**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📞 Contact Form Options

**Currently:** Logs to browser console only

**To enable emails:**

### Formspree (Easiest - No backend)
1. Go to https://formspree.io
2. Sign up free
3. Create form
4. Get endpoint ID
5. Update `src/app/contact/page.tsx` line ~50:
```javascript
// Replace current form action with:
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  // Send to Formspree
  fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: JSON.stringify(formState),
    headers: { 'Accept': 'application/json' }
  })
  // ... rest of code
}
```

## 📊 File Structure Reference

```
/Users/evrensia/PROJECT/RM NEW - VSCODE/
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript config
├── tailwind.config.ts              # Tailwind colors & fonts
├── next.config.ts                  # Next.js config
├── postcss.config.mjs              # CSS processor config
├── .eslintrc.json                  # Code quality
├── .gitignore                      # Git ignore rules
├── README.md                       # Project documentation
├── public/
│   └── images/                     # Your images here
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Homepage
│   │   ├── globals.css             # Global styles
│   │   ├── qui-suis-je/page.tsx
│   │   ├── hypnose/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── formations/page.tsx
│   │   └── infos-pratiques/page.tsx
│   ├── components/
│   │   ├── ui/                     # Button, Card, ThemeToggle
│   │   ├── layout/                 # Header, Footer
│   │   └── sections/               # Hero, Introduction, Services, CTA
│   └── context/
│       └── ThemeContext.tsx        # Theme management
└── node_modules/                   # Dependencies (created by npm install)
```

## ✨ You're All Set!

The website is **ready to run**. Just follow these 3 steps:

1. **Copy your images** to `public/images/`
2. **Run**: `npm install` (one time)
3. **Run**: `npm run dev`
4. **Visit**: http://localhost:3000

## 🎯 Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build           # Build for production
npm start               # Start production server

# Maintenance
npm run lint            # Check code quality
npm install             # Install dependencies
npm update              # Update packages
```

---

**That's it! You now have a professional, modern hypnotherapy website.**

For questions, check:
- Next.js docs: https://nextjs.org/docs
- Tailwind docs: https://tailwindcss.com
- React docs: https://react.dev

**Happy building! 🚀**
