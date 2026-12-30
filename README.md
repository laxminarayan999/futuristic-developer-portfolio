# Futuristic Developer Portfolio — Laxmi Narayan Sahu (LNS)

A futuristic, responsive six-page React + Vite portfolio personalized for **Laxmi Narayan Sahu** (short brand: **LNS**), deployed to GitHub Pages via GitHub Actions.

**Live site:** https://laxminarayan999.github.io/futuristic-developer-portfolio/

## Pages

| Page | Hash route |
| --- | --- |
| Home | `#/` |
| About Me | `#/about` |
| Skills | `#/skills` |
| Projects | `#/projects` |
| Resume | `#/resume` |
| Contact | `#/contact` |

Routing uses React Router's `HashRouter` so refreshing any page works on GitHub Pages without server rewrite rules.

## Tech stack

- React 19 + Vite 6
- React Router 7 (`HashRouter`)
- Plain CSS with responsive, mobile-first layout
- GitHub Actions + `actions/deploy-pages` for continuous deployment

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

`vite.config.js` sets `base` to `/futuristic-developer-portfolio/` for repository-based GitHub Pages hosting. Set `VITE_BASE=/` if deploying to a custom domain or username-level site.

## Personalization (important)

All personal details live in **`src/data/profile.js`**. The site uses the real name **Laxmi Narayan Sahu** and initials **LNS**, plus the authenticated GitHub username `laxminarayan999`.

No educational qualifications, work experience, achievements, or certifications have been invented. Entries marked with an **Editable placeholder** badge in the UI (and `EDIT:` comments in `src/data/profile.js`) are clean placeholders for you to complete:

1. Replace `profile.tagline`, `shortBio`, `location`, `email`, `phone`, `linkedinUrl`, and `otherSocialUrl`.
2. Fill in `editableSections` (`about`, `skillGroups`, `projects`, `resume`) with verified information.
3. Replace `public/Laxmi-Narayan-Sahu-Resume-TEMPLATE.pdf` with your real resume, then set `profile.resumeFile` to the new filename and `profile.resumeIsTemplate = false`.

Regenerate the placeholder PDF with `node scripts/generate-resume-template.mjs`.

## Deployment

`.github/workflows/deploy.yml` builds and publishes `dist/` on every push to `main`. Repository **Settings → Pages → Build and deployment** is set to **GitHub Actions**. No secrets or private credentials are stored in this repository.

## License

MIT — see [LICENSE](LICENSE).
