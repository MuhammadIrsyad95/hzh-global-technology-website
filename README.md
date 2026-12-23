# HZH Global Technology website

Single-page B2B website for Muhammad Irsyad (trading as HZH Global Technology).
Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. Fully static: no database, no API, no third-party scripts.

## Local development

Requires Node.js 20.9 or newer (built and tested with 26.15.1 LTS).

This machine had no Node.js installed, so a portable copy was placed in
`%LOCALAPPDATA%\nodejs-portable`. It is not on your PATH. Either install Node from https://nodejs.org,
or run this once in each new PowerShell window:

```powershell
$env:PATH="$env:LOCALAPPDATA\nodejs-portable\node-v26.15.1-win-x64;$env:PATH"
```

Then:

```powershell
npm install
npm run dev          # http://localhost:3000
```

## Build and check

```powershell
npm run build        # production build, includes type checking
npm start            # serve the production build
npm run typecheck    # type check only (run after at least one build)
```

## Where to edit

| Change | File |
| --- | --- |
| Email, LinkedIn, SEO title and description, menu | `lib/site.ts` |
| Opening screen | `components/Hero.tsx` |
| Services | `components/Services.tsx` |
| Technology logos | `components/TechLogo.tsx` and `public/assets/tech/` |
| Projects | `components/Work.tsx` |
| About | `components/About.tsx` |
| Contact | `components/Contact.tsx` |
| Colors and shared styles | `app/globals.css` |

## Images and logo

Originals stay in `Images/` and are never modified. `npm run assets` derives the logo crops, icons,
social preview and hero image from them. The logo artwork is not redrawn or recolored.

Stock photos are in `public/assets/photos/`. Sources and licences are listed in [CREDITS.md](CREDITS.md).
To replace one, keep the filename and update the alt text and the credits.

`Images/` is listed in `.gitignore`. The generated files are committed, so deployment works without
the originals. Remove that line if you want the originals in Git.

## GitHub

Create an empty repository on GitHub (no README), then from this folder:

```powershell
git init -b main
git add .
git status           # check that no personal or registration documents are listed
git commit -m "Initial website"
git remote add origin https://github.com/<your-account>/<repository>.git
git push -u origin main
```

## Vercel

1. On https://vercel.com choose **Add New > Project** and import the repository.
2. Keep the detected Next.js settings and deploy.
3. After adding a domain, set the environment variable `NEXT_PUBLIC_SITE_URL`
   (for example `https://www.yourdomain.com`, no trailing slash) and redeploy.
   It drives the canonical URL, social preview, sitemap and robots file.

Vercel's Hobby plan is limited to non-commercial use. This is a commercial site, so check the current
terms and expect to need a paid plan.

## Contact flow

There is no form and nothing to configure. Buttons open the visitor's email app with a prefilled
message, the address is shown as text with a copy button, and LinkedIn is offered as an alternative.
