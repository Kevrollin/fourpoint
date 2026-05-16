# EverGreen – Real Estate Landing Page

A professional, fully responsive real estate landing page built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Run Dev Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

### Option 1 – Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2 – GitHub + Vercel Dashboard
1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Vercel auto-detects Next.js – click **Deploy**

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout + fonts + metadata
│   ├── page.tsx         # Main page – assembles all sections
│   └── globals.css      # Global styles + Tailwind base
│
├── components/
│   ├── Navbar.tsx       # Sticky responsive navbar
│   ├── PropertyCard.tsx # Reusable property listing card
│   └── Footer.tsx       # Footer with links + branding
│
└── sections/
    ├── Hero.tsx          # Hero with background, headline, search bar
    ├── Features.tsx      # "Big things in small spaces" feature section
    ├── Stats.tsx         # 100% / 500+ / 150+ / 2,00+ stats row
    ├── MapSection.tsx    # Interactive map + "Best Value" pitch
    ├── PremierHouses.tsx # 6-card property grid
    ├── FAQ.tsx           # Accordion FAQ
    ├── Testimonials.tsx  # Client reviews carousel
    └── CTA.tsx           # "Ready to Make Your Dream…" banner
```

## 🎨 Design Tokens

| Token       | Value     |
|-------------|-----------|
| Primary     | `#1a5c3a` |
| Accent      | `#3db87a` |
| Font Sans   | Sora      |
| Font Display| Playfair Display |

## ✨ Features

- **Mobile-first responsive** – works on all screen sizes
- **Sticky transparent navbar** that turns solid on scroll
- **Hero search bar** with filter dropdowns
- **Interactive FAQ** accordion
- **Testimonial carousel** with dot navigation
- **Property card grid** with hover effects
- **Smooth scroll** and CSS animations
- **Google Fonts** (Sora + Playfair Display)
