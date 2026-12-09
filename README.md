# Bhanu Prasad Pitla | QA Automation Engineer

A single-page QA Automation Engineer portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons. It is a static site with no backend service.

## Portfolio sections

- Home, About, Experience
- Automation Projects
- Technical Skills and Testing Expertise
- Certifications, Education, Contact

Most portfolio content is centralized in `src/data/portfolio.ts`. The four QA automation initiatives are currently marked **Planned** because their repositories and live demos are not available. Their technology stacks and capabilities are presented as proposed scope.

## Local development

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Content and assets

- Replace `public/profile..jpeg` to change the profile photo.
- Replace `public/resume.pdf` with an updated QA Automation resume when available. The current PDF still uses AI/Software Engineer branding and older AI/full-stack projects.
- Update profile details, experience, project plans, skill groups, certifications, and education in `src/data/portfolio.ts`.
- The contact form validates in the browser and opens the visitor's email app with a prefilled message. It does not send from the site.

## GitHub Pages deployment

The workflow in `.github/workflows/pages.yml` builds and deploys on pushes to `main`. It supplies the repository base path `/bhanu-prasad-pitla-portfolio/` at build time and publishes `dist`.

In GitHub, set **Settings → Pages → Build and deployment → GitHub Actions**. The deployed site is expected at:

https://bhanuprasad5066.github.io/bhanu-prasad-pitla-portfolio/

The same Vite app can be hosted elsewhere with `npm run build`; use `dist` as the output directory.
