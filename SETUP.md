# PromoPilot Landing Page - Setup Guide

## Quick Start

1. **Install Dependencies**
```bash
npm install
```

2. **Run Development Server**
```bash
npm run dev
```

3. **Open in Browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Technical Details

### CSS & JavaScript Loading

This project uses:
- **Next.js 16.3.0** with App Router
- **Tailwind CSS v4** with CSS-based configuration
- **Framer Motion** for animations
- **Lucide React** for icons

### Important Notes

1. **Tailwind CSS v4**: This version uses CSS variables and `@import "tailwindcss"` instead of the older `@tailwind` directives.

2. **Custom Colors**: All custom colors are defined in `app/globals.css` using CSS custom properties and utility classes.

3. **Fonts**: Inter and Poppins are loaded from Google Fonts via CSS import.

### Color Palette

- **Primary (Gold)**: `#D8AE55` - Used for CTAs, highlights, and accents
- **Background (Deep Blue)**: `#01041A` - Main background color
- **Secondary**: `#0A0E27` - Alternative background sections
- **Accent**: `#1A1F3A` - Cards and bordered elements

### Typography

- **Body Text**: Inter (sans-serif)
- **Headings**: Poppins (display font)

## Project Structure

```
promo-pilot-landing/
├── app/
│   ├── globals.css         # Tailwind CSS and custom styles
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Home page assembling all sections
├── components/
│   ├── Header.tsx          # Fixed header with navigation
│   ├── Hero.tsx            # Hero section with CTA
│   ├── TrustSection.tsx    # Value proposition
│   ├── ProblemSection.tsx  # Problem statement
│   ├── AnswersSection.tsx  # Key questions answered
│   ├── HowItWorks.tsx      # 3-step process
│   ├── Features.tsx        # Feature grid (7 features)
│   ├── WhyChoose.tsx       # Benefits and reasons
│   ├── DemoSection.tsx     # Demo video section
│   ├── CTASection.tsx      # Final call-to-action
│   ├── FAQ.tsx             # FAQ accordion
│   └── Footer.tsx          # Footer with links
└── public/
    └── logo.png            # PromoPilot logo

```

## Troubleshooting

### CSS Not Loading
- Ensure `app/globals.css` is imported in `app/layout.tsx`
- Clear the `.next` folder: `Remove-Item -Recurse -Force .next` (PowerShell) or `rm -rf .next` (bash)
- Rebuild: `npm run build`

### TypeScript Errors
- Run `npm run build` to check for compilation errors
- Ensure all dependencies are installed: `npm install`

### Development Server Issues
- Kill any process using port 3000
- Restart the dev server: `npm run dev`

## Features Implemented

✅ Modern, minimal, luxury design
✅ Responsive layout (mobile, tablet, desktop)
✅ Smooth scroll animations with Framer Motion
✅ Interactive FAQ accordion
✅ Custom color palette matching brand
✅ Google Fonts (Inter & Poppins)
✅ Fixed header with mobile menu
✅ All landing page sections from requirements
✅ Footer with social links

## Next Steps

1. Replace the logo in `public/logo.png` with your actual logo
2. Add real video/demo links to the Demo section
3. Connect the "Book a Demo" buttons to your booking system
4. Add analytics tracking (Google Analytics, etc.)
5. Set up SEO metadata and Open Graph tags
6. Configure domain and deployment (Vercel recommended)

## Support

For issues or questions, check:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
