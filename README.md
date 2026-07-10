# Preet Chauhan — Portfolio

A dark, premium portfolio built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion**.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build → dist/
npm run preview  # serve the production build locally
```

## Customize

| What | Where |
| --- | --- |
| Name, roles, bio, socials, email, journey timeline, skills | [src/data/profile.ts](src/data/profile.ts) |
| Projects, case-study copy, metrics, gallery panels | [src/data/projects.ts](src/data/projects.ts) |
| Colors, fonts, design tokens | `@theme` block in [src/index.css](src/index.css) |
| Profile photo | Drop your photo at `public/portrait.jpg` (square works best). Until then a gradient monogram is shown automatically. |
| Contact form backend | Set `FORM_ENDPOINT` in [src/components/Contact.tsx](src/components/Contact.tsx) (e.g. a Formspree URL). While empty, the form simulates a successful send. |

## Deploy

The build output is a static SPA in `dist/`.

- **Vercel** — works out of the box (`vercel.json` includes the SPA rewrite).
- **Netlify** — works out of the box (`public/_redirects` included).
- Anything else — serve `dist/` and rewrite all routes to `index.html`.

## Security

- **No secrets in the repo** — the site is a static SPA with no backend and no API keys.
- **Security headers** ship with the deploy config: CSP (self-only scripts, Google Fonts allowed for styles/fonts), `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, HSTS and COOP. Vercel reads them from `vercel.json`; Netlify from `public/_headers`.
- **If you enable the form backend** (set `FORM_ENDPOINT` in `src/components/Contact.tsx`), add its origin to `connect-src` in **both** header files, e.g. `connect-src 'self' https://formspree.io`.
- Form inputs are length-capped (`maxLength` + validation), payloads are trimmed before send, and requests abort after 10s.
- All external links use `rel="noreferrer noopener"`; no `dangerouslySetInnerHTML`, `eval`, or raw `innerHTML` anywhere.
- `npm audit`: 0 known vulnerabilities at last check.

## Architecture notes

- Routes: `/` (single-page sections), `/work/:slug` (case studies, code-split via `React.lazy`), `*` (404).
- Case-study lightbox uses Framer Motion shared-element (`layoutId`) transitions, with Escape/arrow-key controls and body scroll-locking.
- Accessibility: skip-to-content link, semantic landmarks, labelled icon links, `aria-invalid`/`aria-describedby` form validation, focus-visible rings, and `prefers-reduced-motion` respected in both CSS and JS-driven animations.
