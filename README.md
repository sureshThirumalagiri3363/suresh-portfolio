# Suresh Thirumalagiri Portfolio

A responsive recruiter portfolio built with React, TypeScript, Vite, Tailwind CSS 4, and Framer Motion.

## Local development

Use Node.js 20.19 or newer (Vite 8 requirement).

```bash
npm install
npm run dev
```

Open http://localhost:5173. Run `npm run check` before deploying. It runs ESLint and the TypeScript/Vite production build. `npm run preview` serves the production output locally.

## Production settings

- Vercel detects Vite automatically. Build command: `npm run build`; output directory: `dist`; install command: `npm install`.
- `vercel.json` configures the SPA fallback, security headers, and immutable caching for Vite's hashed build assets.
- `public/robots.txt`, `public/sitemap.xml`, and canonical/Open Graph metadata currently target `https://suresh-portfolio.vercel.app/`. If Vercel assigns a different project URL, update the canonical URL, Open Graph URLs, `robots.txt`, and `sitemap.xml` before launch.
- A Vercel project URL cannot contain spaces. `https://Suresh portfolio.vercel.app` is not a valid hostname; `suresh-portfolio.vercel.app` is the assumed URL-safe project slug, subject to availability.

## Resume and profile assets

- Hero portrait: responsive 120, 240, and 600px WebP variants in `public/`; the mobile-sized file is under 2 KB.
- Resume: `public/resume/Thirumalagiri_Suresh_Resume_Final.pdf`.
- View Resume opens the PDF in a new tab; Download Resume downloads it directly. The page also embeds a native PDF preview.

## Optional environment variables

Copy `.env.example` to `.env.local` for local work. In Vercel, add the same variables under **Project Settings → Environment Variables**, then redeploy.

- `VITE_LINKEDIN_URL`: full LinkedIn profile URL. The literal `PASTE_MY_LINKEDIN_URL` is intentionally rejected, so it cannot produce a broken link.
- `VITE_CONTACT_EMAIL`: public email override. The current default is the email listed on the supplied resume.
- `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`: optional EmailJS browser integration. Without these, the form opens the visitor's email application.

Only EmailJS's public key belongs in this browser app. Never put private credentials in `VITE_*` variables.

## Push to GitHub

If the directory is not already connected to a Git repository, create an empty GitHub repository first, then run these commands from the project root (replace the repository URL):

```bash
git init
git add .
git commit -m "Prepare portfolio for Vercel deployment"
git branch -M main
git remote add origin https://github.com/<github-user>/<repository>.git
git push -u origin main
```

For an existing repository, skip `git init`, add the intended remote only if one is not already configured, then `git add .`, commit, and push the current branch. This workspace currently has no `.git` directory or configured remote.

## Deploy on Vercel

1. Push the project to GitHub using the commands above.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import the GitHub repository and select the `main` branch.
4. Confirm the Vite preset, `npm install`, `npm run build`, and output directory `dist`.
5. Add `VITE_LINKEDIN_URL`, `VITE_CONTACT_EMAIL`, and EmailJS values if available. Leave the LinkedIn value unset until you have the real profile URL.
6. Deploy. Vercel will provide the final project domain; make sure it matches the canonical URL used in the metadata, `robots.txt`, and `sitemap.xml`.
7. Open the production site and verify the resume, image, GitHub links, contact form fallback, and mobile navigation.

Vercel automatically builds and deploys new commits pushed to the connected production branch. Preview deployments are created for other branches and pull requests.

## Custom domain

In **Vercel → Project → Settings → Domains**, add `sureshthirumalagiri.dev`. Follow the exact DNS records Vercel displays at your domain registrar; Vercel provisions HTTPS after verification. Set the custom domain as the production primary domain, then update the canonical URL, Open Graph URLs, sitemap, and robots sitemap line to `https://sureshthirumalagiri.dev` and redeploy.

## Production checks

Run:

```bash
npm run check
npm run preview
```

For a Lighthouse run, serve the production preview and run Lighthouse in Chrome against its local URL. Recheck Performance, Accessibility, Best Practices, and SEO after adding the final LinkedIn URL and production domain. Scores depend on the browser and network at measurement time; they are not hardcoded or guaranteed here.