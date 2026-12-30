# LNS — Futuristic Developer & Data Science Portfolio

A futuristic, glassmorphism-inspired personal portfolio for **Laxmi Narayan Sahu (LNS)** — BCA 3rd Year student at Shri Shankaracharya Professional University, Bhilai, Chhattisgarh, India.

**Live website:** https://laxminarayan999.github.io/LNS-Developer-Portfolio/

**Professional title:** Aspiring Developer | Data Science Learner | BCA Student

---

## Overview

Built with React, Vite, Tailwind CSS, Three.js / React Three Fiber, Framer Motion, GSAP, Recharts, and React Router DOM. The site ships with seven pages, a simulated developer terminal, live GitHub statistics from the GitHub REST API, a custom cursor, click sound effects, dark/light themes, and a responsive glassmorphism design system.

---

## Features

- **Custom Cursor** — purple dot + glowing trailing ring with hover expansion (desktop fine-pointer only).
- **Interactive 3D Animations** — floating purple sphere, rotating geometries, particles, mouse parallax via Three.js + React Three Fiber + Drei, with a lightweight WebGL fallback and lazy loading.
- **Glassmorphism UI** — reusable `.glass-card`, `.glass-nav`, `.glass-panel`, `.glass-terminal` classes with blur, translucent surfaces, white borders, and purple glow.
- **Dark / Light Mode** — theme switcher persisted in LocalStorage, applied across all pages.
- **Clicking Sound Effects** — low-volume synthesized WAV feedback for clicks, navigation, theme switching, and terminal input; mute/unmute preference persisted; no automatic playback.
- **Smooth Animations** — Framer Motion hero reveals, typing effect, scroll reveals, page transitions, GSAP background parallax, and `prefers-reduced-motion` support.
- **Loading Screen** — animated LNS logo, progress bar, percentage counter, subtle particles, smooth fade-out.
- **Interactive Terminal** — `help`, `about`, `skills`, `projects`, `github`, `education`, `contact`, `whoami`, `date`, `clear`, command history (↑/↓), and animated output.
- **GitHub Dashboard** — real public profile, repos, stars, languages, charts, and public activity via the GitHub REST API; handles loading, errors, empty data, and rate limits.
- **Animated Project Cards** — 3D hover tilt, image zoom, purple glow, category filters, and detail modal.
- **Contact Form** — EmailJS integration, validation, loading animation, success/error alerts, honeypot + time/cooldown spam prevention.
- **Navigation & Utility** — responsive glass navbar, scroll progress indicator, back-to-top button, smooth scrolling, error boundaries, code splitting, lazy routes.

---

## Technologies

| Area | Stack |
| --- | --- |
| Frontend | React 18, Vite 5, JavaScript (ESM), HTML5, CSS3 |
| Styling | Tailwind CSS 3, Custom CSS, CSS Variables |
| Animation | Framer Motion 11, GSAP 3 |
| 3D | Three.js, React Three Fiber 8, Drei 9 |
| Navigation | React Router DOM 6 (`HashRouter` for GitHub Pages compatibility) |
| Icons | Lucide React |
| Data Viz | Recharts 2 |
| Integrations | GitHub REST API, EmailJS |
| Deployment | Git, GitHub Actions, GitHub Pages |

---

## Screenshots

Screenshots can be added here once the site is deployed:

| Home | Skills | Projects | GitHub |
| --- | --- | --- | --- |
| _Add `docs/screenshots/home.png`_ | _Add `docs/screenshots/skills.png`_ | _Add `docs/screenshots/projects.png`_ | _Add `docs/screenshots/github.png`_ |

---

## Project Structure

```
LNS-Developer-Portfolio/
├── public/
│   ├── images/          # Project thumbnails & profile placeholder
│   ├── sounds/          # Subtle click/nav/theme/terminal WAVs
│   ├── favicon.svg
│   └── logo.svg
├── src/
│   ├── mainfile.jsx     # Actual React entry point (loaded by index.html)
│   ├── App.jsx          # Routing + global layout
│   ├── components/      # Navbar, Footer, CustomCursor, Terminal, ThreeDScene, etc.
│   ├── pages/           # Home, About, Skills, Projects, GitHub, Education, Contact
│   ├── data/            # personalInfo.js, skills.js, projects.js, socialLinks.js, navigation.js
│   ├── hooks/           # useTheme.js, useSound.js, useGitHub.js
│   ├── services/        # githubService.js, emailService.js
│   ├── styles/          # global, themes, glassmorphism, animations, responsive CSS
│   └── assets/          # Local images and icons
├── .github/workflows/deploy.yml
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── mainfile             # Launcher / quick reference (not a second app entry)
└── README.md
```

---

## Installation & Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Run data / asset checks
npm test

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Environment Setup

Copy `.env.example` to `.env` and add your EmailJS credentials:

```bash
cp .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key (safe for client-side use) |
| `VITE_GITHUB_USERNAME` | Optional override (defaults to `laxminarayan999`) |
| `VITE_GITHUB_TOKEN` | Optional token for higher API rate limits; **do not commit** |

EmailJS template variables: `{{from_name}}`, `{{from_email}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`, `{{to_email}}`. Destination email: `laxminarayansahu059@gmail.com`.

`.env` is git-ignored and never committed. When EmailJS is not configured, the contact form clearly explains the setup and provides a direct `mailto:` link.

---

## Editing Personal Content

- **Personal info, email, social URLs:** `src/data/personalInfo.js` (single source of truth).
- **Skills:** `src/data/skills.js` (organized by category, easy to add/remove).
- **Projects:** `src/data/projects.js` — technology tags, suggested feature lists, GitHub URLs, and live demo URLs are editable placeholders until verified against the real implementations.
- **Navigation:** `src/data/navigation.js`.
- **Profile photo:** replace `public/images/profile-placeholder.svg` with your own photo and update `profileImage` in `src/data/personalInfo.js`.

---

## GitHub Pages Deployment

`vite.config.js` sets `base: '/LNS-Developer-Portfolio/'` and the app uses `HashRouter`, so deep links work on GitHub Pages without a server-side rewrite rule.

1. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually).
2. `.github/workflows/deploy.yml` installs dependencies, builds `dist`, and deploys via `actions/deploy-pages@v4`.
3. In repository **Settings → Pages**, select **GitHub Actions** as the source (required once for the first deployment).
4. The site becomes available at https://laxminarayan999.github.io/LNS-Developer-Portfolio/
