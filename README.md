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
| Ordered evidence search and shortcuts | [Evidence finder](src/components/EvidenceFinder.tsx) |
| Interactive image preprocessing | [Pixel lens](src/components/PixelLens.tsx) |
| Typography, colors and responsive layouts | [Styles](src/index.css) |
| Profile photo | [Portrait](public/portrait.jpg) |

The homepage downsamples a bundled reference photograph to 64 × 64 in a browser canvas. The divider reads a pixel on row 32, and the readout divides its RGB channels by 255. [Chelsea the cat](https://scikit-image.org/docs/0.24.x/api/skimage.data.html#skimage.data.chelsea) is a CC0 photograph by Stefan van der Walt, distributed with scikit-image. The notebook’s separate test set supplies the model comparison. Keep the 50 test and 209 training examples separate when updating results.

The two prompt walkthroughs map illustrative questions to instructions in the linked source revisions. Portfolio search runs locally over the project, experience and coursework content. Open it from the header or with Ctrl+K / ⌘K.

The contact form opens a draft in the visitor’s email app. It requires no backend or environment variables. To enable the optional form backend, set `FORM_ENDPOINT` in [Contact](src/components/Contact.tsx) and add the endpoint origin to `connect-src` in both `vercel.json` and `public/_headers`.

## Browser checks

The pull-request workflow runs the production build and checks it in Chrome. It exercises keyboard navigation, the mobile menu, project filters, all six case-study routes, the classifier comparison and contact validation. It checks the pixel readout against an independent canvas sample, exercises touch and keyboard controls, and follows all six prompt scenarios and the evidence search. It also checks horizontal overflow and runs axe accessibility rules on the homepage, evidence finder and classifier case study. External provider responses are logged separately. Desktop and mobile screenshots are retained with the workflow run for three days.
