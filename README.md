# Mohan Munusamy – Portfolio

Premium personal portfolio website built with **React.js + Vite**, pure CSS, Framer Motion animations, and a dark cyberpunk-minimalist aesthetic.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       – Sticky navbar with mobile hamburger
│   ├── Hero.jsx         – Hero with typing animation & background FX
│   ├── About.jsx        – Summary, education, internship overview
│   ├── Skills.jsx       – Animated skill category cards
│   ├── Projects.jsx     – Project cards with tech badges
│   ├── Internship.jsx   – Timeline-style experience section
│   ├── Contact.jsx      – Contact form + info panel
│   └── Footer.jsx       – Footer with social links
│
├── styles/
│   ├── global.css       – Design tokens, reset, utilities
│   ├── Navbar.css
│   ├── Hero.css
│   ├── About.css
│   ├── Skills.css
│   ├── Projects.css
│   ├── Internship.css
│   ├── Contact.css
│   └── Footer.css
│
├── data/
│   └── portfolioData.js – Central data store (edit your info here)
│
├── App.jsx
└── main.jsx
```

## ✏️ Customization

Edit **`src/data/portfolioData.js`** to update:
- Personal info (name, email, social links)
- Education details
- Skills list
- Projects
- Internship

## 📦 Tech Stack

- **React 18** + **Vite 5**
- **Framer Motion** – Scroll-triggered animations
- **React Type Animation** – Typing effect in hero
- **React Icons** – Icon library
- **CSS custom properties** – Theming without Tailwind

## 🎨 Design Features

- Dark cyberpunk-minimalist theme
- Glassmorphism cards (`backdrop-filter`)
- Animated grid + orb background in hero
- Neon cyan (`#00f5d4`) accent system
- `Syne` display font + `Space Mono` code font
- Mobile-responsive with hamburger menu
- Scroll-triggered section reveals

## 🔧 Wiring Up the Contact Form

The contact form UI is complete. To make it functional, integrate one of:
- **EmailJS** – `npm install @emailjs/browser`
- **Formspree** – Replace `onSubmit` to `POST` to your Formspree endpoint
- **Netlify Forms** – Add `netlify` attribute to the `<form>` tag when deploying

## 🌐 Deployment

Works on Vercel, Netlify, or GitHub Pages:

```bash
npm run build
# Deploy the `dist/` folder
```
