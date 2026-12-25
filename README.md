# Qustomer Next.js 16 Template

Built with your exact requested stack:
- **Next.js `^16.5.3`** (App Router, Turbopack, SSG + ISR `revalidate = 3600`, `src/proxy.ts`)
- **React `^19.2.7` & TypeScript `^6.0.3`**
- **Tailwind CSS `^4.3.1`** (`@tailwindcss/postcss`, `@tailwindcss/forms`, `@tailwindcss/typography`, `tailwind-bootstrap-grid`)
- **Theme system:** Custom dark/light mode generated from `src/config/theme.json` via `scripts/themeGenerator.js`
- **Fonts:** `Inter Tight` & `Urbanist` via `next/font/google`
- **Icons:** `react-icons ^5.6.0`
- **Animation & Motion:** `gsap ^3.15.1` (`ScrollTrigger`) & `lenis ^1.3.32` dynamically lazy-loaded + HTML5 `<canvas>` particle effects

## Run Locally
```bash
npm install
npm run dev
```
`npm run dev` and `npm run build` automatically run `node scripts/themeGenerator.js` to regenerate `src/styles/theme-generated.css` from `src/config/theme.json`.
