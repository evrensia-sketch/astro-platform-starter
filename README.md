# Renée-Marie Deumié - Hypnothérapeute Website

A modern, professional website for a hypnotherapy practice in Paris 20e, built with Next.js, React, TypeScript, and Tailwind CSS.

## 🎨 Features

- **Responsive Design**: Mobile-first approach with perfect UX on all devices
- **Dark/Light Mode**: Theme toggle with smooth transitions
- **Professional Color System**: Purple (#6b38d4), Teal, and Gold palette
- **Glassmorphism Navigation**: Beautiful blurred glass effect
- **Smooth Animations**: Framer Motion animations throughout
- **Beautiful Typography**: Playfair Display headlines with Inter body text
- **SEO Optimized**: Meta tags and structured data ready
- **Performance**: Optimized images, lazy loading, code splitting

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1. **Copy your images** to `public/images/`:
   ```
   - profilerennemarie.jpeg
   - f1.jpeg
   - f2.jpeg
   - richard-bandler.png (if available)
   - penelope-vasseur.jpeg (if available)
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Theme provider
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   ├── qui-suis-je/        # About page
│   ├── hypnose/            # Hypnosis tools overview
│   ├── contact/            # Contact form
│   ├── formations/         # Training page
│   └── infos-pratiques/    # Practical info
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── layout/             # Header, Footer
│   └── sections/           # Homepage sections
├── context/                # React context (Theme)
└── public/
    └── images/             # Image assets
```

## 🎯 Pages Included

### Main Pages (5)
- **/** - Homepage with hero, services, testimonials, CTA
- **/qui-suis-je** - About the practitioner
- **/hypnose** - Hypnosis tools overview
- **/formations** - Training programs
- **/infos-pratiques** - Practical information (hours, pricing, location)
- **/contact** - Contact form with information

### Ready for Expansion
- Blog pages (blog listing + articles)
- Additional hypnosis tool pages
- Service pages
- Testimonials page

## 🛠 Build & Deploy

### Build for production:
```bash
npm run build
npm start
```

### Deploy to Netlify:
```bash
# Option 1: Connect GitHub repo to Netlify
# Option 2: Use Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=.next
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to change the color palette:
- Primary (Purple): `#6b38d4`
- Secondary (Teal): `#006b5f`
- Tertiary (Gold): `#825100`

### Typography
Fonts are imported in `src/app/layout.tsx`:
- Headlines: Playfair Display
- Body: Inter
- Accents: Cormorant Garamond

### Content
Update content directly in the page files (`.tsx` files in `src/app/`)

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

All components are optimized for mobile-first design.

## 🔐 Environment Variables

Create `.env.local` if needed:
```
# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

## 📞 Contact Integration

The contact form currently logs to console. To enable email:

### Option 1: Formspree (Recommended - No Backend)
1. Visit https://formspree.io
2. Create account and form
3. Update contact form action

### Option 2: SendGrid
1. Get API key from SendGrid
2. Add to environment variables
3. Integrate with API route

### Option 3: Nodemailer (Self-hosted)
1. Create API route: `src/app/api/contact/route.ts`
2. Configure SMTP settings
3. Update form submission

## 🚀 Next Steps

1. **Add more pages**: Copy structure from existing pages
2. **Blog system**: Create `/blog` pages and dynamic routing
3. **Booking system**: Integrate Calendly or similar
4. **Analytics**: Add Google Analytics or Posthog
5. **SEO**: Update meta tags per page
6. **Images**: Optimize and add all assets

## 📊 Performance Checklist

- [ ] Images optimized (use WebP)
- [ ] All pages have meta descriptions
- [ ] Links tested and working
- [ ] Mobile responsive verified
- [ ] Dark mode tested
- [ ] Forms functional
- [ ] PageSpeed Insights score > 80

## 🐛 Troubleshooting

**Images not showing?**
- Ensure images are in `public/images/`
- Use correct filename in Image component
- Check browser console for 404 errors

**Dark mode not working?**
- Clear localStorage: `localStorage.clear()`
- Check browser has JavaScript enabled

**Build errors?**
- Delete `node_modules` and `.next`
- Run `npm install` and `npm run build` again

## 📝 License

All content © 2026 Renée-Marie Deumié. Code available for the website build.

## 🎯 Support

For questions or issues:
- Check Next.js docs: https://nextjs.org/docs
- Check Tailwind docs: https://tailwindcss.com/docs
- Check Framer Motion: https://www.framer.com/motion/

---

**Happy coding! 🚀**
