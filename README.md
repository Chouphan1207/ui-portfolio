 # 🧠 Ted’s Portfolio — Freshly crafted with Next.js & Tailwind CSS

A fresh, modern developer portfolio built with [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com), and TypeScript — showcasing projects, experience, and a unique design aesthetic with cyan-themed palettes.

> 🔗 Live Site: [tedsportfolio.vercel.app](https://tedsportfolio.vercel.app)

---

## ✨ Features

- ✨ **Custom Intro Loader** — immersive page entrance animation
- 🎨 **Blue-tinted Dark/Light Themes** — OKLCH color system, Tailwind CSS v4
- 🎥 **Smooth Page Transitions** — built with Framer Motion
- 🖼️ **Project Showcase** — highlight real work with engaging presentation
- 💡 **Responsive & Accessible** — mobile-first, a11y-friendly design
- ⚡ **Instant Load Times** — deployed on [Vercel](https://vercel.com) for peak performance

---

## 🔧 Tech Stack

| Category        | Tools Used                                          |
|-----------------|-----------------------------------------------------|
| Framework       | [Next.js (App Router)](https://nextjs.org)          |
| Styling         | [Tailwind CSS v4](https://tailwindcss.com)          |
| Animation       | [Framer Motion](https://www.framer.com/motion/)     |
| Fonts           | [Geist](https://vercel.com/font) via `next/font`    |
| Language        | TypeScript                                          |
| Deployment      | [Vercel](https://vercel.com)                        |

---

## 📂 Project Structure
/
├── app/ # App directory (Next.js routing)
├── components/ # Reusable UI components
├── lib/ # Utilities and config
├── public/ # Static assets (images, icons)
├── styles/ # Global styles + theme setup
└── tailwind.config.ts # Tailwind + OKLCH color theming

---

## 🚀 Getting Started

# 🧠 Ted’s Portfolio — Freshly crafted with Next.js & Tailwind CSS

A fresh, modern developer portfolio built with [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com), and TypeScript — showcasing projects, experience, and a unique design aesthetic with cyan-themed palettes.

> 🔗 Live Site: [tedsportfolio.vercel.app](https://tedsportfolio.vercel.app)

---

## ✨ Features

- **Custom Intro Loader** — immersive page entrance animation
- **Blue-tinted Dark/Light Themes** — OKLCH color system, Tailwind CSS v4
- **Smooth Page Transitions** — built with Framer Motion
- **Project Showcase** — highlight real work with engaging presentation
- **Responsive & Accessible** — mobile-first, a11y-friendly design
- **Instant Load Times** — deployed on [Vercel](https://vercel.com) for peak performance

---

## 🔧 Tech Stack

| Category   | Tools Used                                      |
|-----------|-------------------------------------------------|
| Framework | [Next.js (App Router)](https://nextjs.org)      |
| Styling   | [Tailwind CSS v4](https://tailwindcss.com)      |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Language  | TypeScript                                      |
| Hosting   | [Vercel](https://vercel.com)                    |

---

## 📂 Project Structure

- `app/` — Next.js App Router pages
- `components/` — reusable UI components
- `lib/` — utilities and config
- `public/` — static assets (images, icons)

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

You can begin editing the homepage in `app/page.tsx`.

### Firebase configuration

Firebase Auth and Firestore use the `NEXT_PUBLIC_FIREBASE_*` variables from
`.env.local`. To configure another environment, copy
[`.env.example`](./.env.example) to `.env.local` and fill in the values from
your Firebase project settings. Keep `.env.local` out of version control.

## � Updating the project

### Update dependencies (safe)

This updates `package-lock.json` to the latest versions allowed by your current `package.json` ranges:

```bash
npm update
```

### Upgrade dependency ranges (optional)

If you want to bump major versions too:

```bash
npx npm-check-updates -u
npm install
```

### PostCSS / Tailwind notes

This repo uses Tailwind v4. The repo-root `postcss.config.mjs` is configured to use `@tailwindcss/postcss`.

If you run a separate Vite app from a subfolder, give that folder its own `postcss.config.*` so PostCSS resolves plugins from the correct `node_modules`.

## 📬 Contact

Reach out via the contact form on the site, or email me at **chouphan1207@gmail.com**.

## 📄 License

This project is open-sourced under the MIT License.
