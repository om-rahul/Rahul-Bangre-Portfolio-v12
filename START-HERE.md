# Rahul S. Bangre · Engineering Portfolio

**Version 12** · Published 13 December 2026  
[Open the live portfolio](https://rahul-bangre-engineering.modernlake.chatgpt.site/)

## Typography

The site uses Cambria when available on the device. Caladea is included under the SIL Open Font License for other devices. The web fonts are in source/public/fonts. Code examples retain their fixed-width font.

## Preview on your computer

1. Extract the complete ZIP to a private folder.
2. Install Node.js 24 if needed. Open a terminal in the folder containing this guide.
3. Run `node preview.mjs` and open [the local portfolio](http://127.0.0.1:4173/).
4. Press Ctrl+C in the terminal to stop. If port 4173 is busy, run `node preview.mjs 4174` and use the address shown.

The preview runs the bundled server build with an empty, in-memory database. No npm install is required for this preview. Node may print a SQLite or module warning on startup. It uses the bundled 20 project records and 10 architecture labs. Contact submission, sign-in and owner changes are disabled. External links require internet access.

## Edit the portfolio

Open the source folder in your editor. To work on the Next.js application, run these commands from the folder containing this guide.

```sh
cd source
npm ci
npm run dev
```

Open http://localhost:3000/ and stop the server with Ctrl+C when finished. The development server shows edits. The preview above uses the packaged build until you run `npm run build:hosted` from the source folder. Keep an original copy before rebuilding.

| What you want to change | Location inside source |
| --- | --- |
| Profile, contact links, experience and skills | content/site.ts |
| Homepage and design | app/page.tsx and app/globals.css |
| Cloud illustration and AKS walkthrough | components/cloud-stack.tsx and components/pipeline.tsx |
| Technology logos and résumé | public/logos and public/resume.pdf |
| Projects and architecture content | content/projects.json and content/architecture-labs.json |
| Certifications and badges | content/certifications.ts and public/badges |
| Hosted server and database schema | hosting and drizzle |
| Original private documents | private/study-guides |

## Keep this backup private

The source and the compiled server contain private study guides. Do not upload this ZIP, the entire source folder or the server bundle to a public repository or static web directory. Share the live portfolio link with visitors. The compiled server is designed to run as server code.

This export includes the published source, lockfile, assets, server build, schema, tests and an empty environment template. It excludes credentials, live database contents, inquiries, revision history, separate storage uploads and browser-local preferences. Owner changes stored only in the live database require a separate data backup.

For a separate deployment, set the public URL for that host and configure its own environment variables. The managed server uses the DB and GUIDE_FILES bindings and trusted authentication for owner access. The standalone Next.js setup uses different contact settings. See source/README.md for implementation notes. This guide supersedes earlier project counts in the original documentation.

## Check the backup

SHA256SUMS.txt lists the SHA-256 hash of every other file. The source revision is 27888471d885e3a1b915b9c612ec386cf3658e02. Run these checks from the source folder with Node.js 24.

```sh
npm test
node scripts/check-portfolio.mjs
node scripts/check-projects.mjs
node scripts/check-guides.mjs
```
