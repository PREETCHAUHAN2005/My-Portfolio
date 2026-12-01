# Preet Chauhan — Machine Learning Portfolio

A React and TypeScript portfolio featuring a NumPy classifier, applied ML experience, prompt source code and full-stack case studies.

## Run locally

```bash
npm ci
npm run dev
npm run build
npm run preview
```

The production build runs TypeScript and Vite and writes a static SPA to `dist/`. Vercel uses the existing catch-all rewrite for direct links to `/work/:slug`. Netlify uses `public/_redirects`.

## Update the portfolio

| Content | Location |
| --- | --- |
| Résumé, social links, courses and certificates | [Profile](src/data/profile.ts) |
| Project copy, evidence links, evaluation counts and prompt examples | [Projects](src/data/projects.ts) |
| Experience and education | [Experience](src/components/About.tsx) |
| Typography, colors and responsive layouts | [Styles](src/index.css) |
| Profile photo | [Portrait](public/portrait.jpg) |

The featured figure compares both networks on the same 50 held-out images. Keep the training set separate when updating results. The prompt cards link to the exact source revisions used for their descriptions.

The contact form opens a draft in the visitor’s email app. It requires no backend or environment variables. To enable the optional form backend, set `FORM_ENDPOINT` in [Contact](src/components/Contact.tsx) and add the endpoint origin to `connect-src` in both `vercel.json` and `public/_headers`.

## Browser checks

The pull-request workflow runs the production build and checks it in Chrome. It exercises keyboard navigation, the mobile menu, project filters, all six case-study routes, the classifier comparison and contact validation. It also checks horizontal overflow and runs axe accessibility rules on the homepage and classifier case study. External provider responses are logged separately. Desktop and mobile screenshots are retained with the workflow run for three days.
