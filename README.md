# Mogador Waves 🌊

A surf and kite website for **Essaouira (Mogador), Morocco**: events, spots and places to stay, with cinematic scroll animations.

**Live demo:** https://mogador-waves.vercel.app/

![Mogador Waves demo](docs/demo.gif)

---

## About

Mogador Waves is a redesign of my first, basic surf project (Taghazout Surf Expo), rebuilt from scratch in React to practise advanced animation, responsive layout and UX.

The design is inspired by the Dribbble shot *Surfing Landing Page* by **QClay**, adapted with original content, an original logo and Moroccan surf spots.

> **Demo project:** the camps are invented, and the booking form runs in demo mode, so no data is sent. Photos are from Pexels and Unsplash.

## Features

- **Intro screen** with a wave-animated headline, live Essaouira clock and a floating video preview
- **Circle reveal**: the video preview grows into the full-screen hero, with a single video and no reload
- **Grid hero** with letters clipped by the grid lines and sliding into place, plus a magnetic "Get started" button
- **Schedule slider** driven by scroll (sticky section, cards sliding as one strip, direction-aware text)
- **About** section with Mogador's surf spots and Google Maps links
- **Camps** with a booking modal and a **custom range calendar** (check-in / check-out, nights count, past days disabled)
- **Riders' favourites** panel with Morocco's best-known surf spots
- **"Beyond the waves"** endless photo strip in the footer
- **Navbar** that adapts its colours to the section underneath, and a full-screen animated menu on mobile
- **Responsive** from 390px phones to large desktops
- **Accessibility**: semantic HTML, ARIA labels, keyboard support (Esc closes panels) and `prefers-reduced-motion` support
- **Performance**: compressed images and video, lazy-loaded footer images, fast-start video

## Tech stack

- **React** + **Vite**
- **Motion** (Framer Motion) for animations
- **DayPicker** for the booking calendar
- **Lucide** icons
- Plain **CSS** with custom properties (no UI framework)
- **ESLint**

## Project structure

```
src/
├── components/   # reusable pieces (Navbar, Logo, HeroLetters, BookingModal, ...)
├── sections/     # page sections (Intro, Hero, About, Schedule, Camps)
├── data/         # content as data (events, camps, spots, nav links, ...)
├── hooks/        # custom hooks (useMediaQuery)
└── utils/        # helpers (Google Maps links)
public/
├── images/       # events/, camps/, spots/, beyond/
└── videos/       # hero video
```

## Getting started

```bash
git clone https://github.com/wiissal/mogador-waves.git
cd mogador-waves
npm install
npm run dev
```

Then open http://localhost:5173.

## What I learned

- Building scroll-driven animations with `useScroll`, sticky sections and `AnimatePresence`
- Clip-path transitions, spring physics and staggered variants with Motion
- Keeping the same React element mounted across a transition to avoid reloading media
- Designing mobile layouts separately instead of shrinking the desktop one
- Diagnosing performance issues (a 33 MB video, multi-MB photos) and fixing them
- Respecting user settings such as reduced motion

## Next steps

- A real booking flow with a serverless function (Node + Nodemailer)
- WebGL effects on the schedule cards (bend and water ripple)
- A wavy "loop back" transition at the end of the page

## Author

**Wissal**, full-stack developer (React, React Native, Node.js)
[GitHub](https://github.com/wiissal)
