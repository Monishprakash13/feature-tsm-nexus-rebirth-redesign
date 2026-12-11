# TSM Nexus Website

React site for [tsmnexus.in](https://tsmnexus.in).

## Development

- `npm start` starts the local development server.
- `npm test -- --watchAll=false` runs the tests once.
- `npm run build` creates the production assets, pre-renders every public route into standalone HTML, generates `build/404.html`, and refreshes the upload-ready `hostinger-frontend/` directory.

The public routes are `/`, `/method`, `/cohort`, `/contact`, `/guide`, and `/apply`. Route titles, descriptions, canonicals, and Open Graph tags are defined in `src/lib/seo.js`. Update those values when the SEO team supplies final copy.

## Forms API and email notifications

The Node.js application in `backend/` follows the repository's Express + ESM + built-in SQLite pattern and requires Node.js 22.13 or later. It validates and stores applications, contact enquiries, and Field Guide leads in SQLite, preserves the existing `/api/*` admin dashboard contract, and then attempts an administrator email through Nodemailer. Mail failure does not discard a saved submission or fail its response. The repository previously had no backend source or database to migrate, so this backend creates a new database; it cannot import records from an external API.

The Express process serves both the React production build and the API from the same origin. For local development, copy `.env.example` to `.env`, replace the secrets, set `CORS_ORIGIN=http://localhost:3000` in `.env`, then run the frontend build once and start both development servers in separate terminals:

```powershell
npm install
npm run build
npm --prefix backend install
npm --prefix backend run dev
npm start
```

In local frontend development, create `.env.development.local` with `REACT_APP_BACKEND_URL=http://localhost:4000`; remove that override for production so requests use the same-origin `/api` path. The backend loads `.env` from the repository root. Keep `.env` out of Git. SMTP settings are not prefixed with `REACT_APP_` and are never included in browser code.

### Hostinger configuration

Build the React site with `npm run build`, then deploy the repository as a Hostinger Node.js application with `backend/` as the app root and `npm start` as its startup command. Ensure the built `build/` directory is present one level above `backend/`; Express serves it alongside `/api`. In Hostinger hPanel's Node.js app **Environment variables**, configure the SMTP values from `.env.example`, an `ADMIN_PASSWORD` of at least 12 characters, an `ADMIN_TOKEN_SECRET` of at least 32 random characters, `NODE_ENV=production`, `TRUST_PROXY=true` when behind Hostinger's single trusted proxy, and `DATABASE_PATH` pointing to writable persistent storage. The production default allows same-origin requests without CORS middleware; configure `CORS_ORIGIN` only when the frontend is served from a different origin.

The real SMTP password belongs only in the backend app's Hostinger environment variables. Hostinger SMTP uses SSL/TLS on port `465`; the sender is `forms@tsmnexus.com`, the recipient is `monish@tsmnexus.com`, and valid customer email addresses are used only as `Reply-To`. Set `GUIDE_PDF_PATH` to the server path of the Field Guide PDF and upload that PDF there—the PDF itself is not included in this repository.

## Apache / Hostinger deployment

This static-only option serves the brochure site but does not run the forms API, email notifications, or admin dashboard. Use the Node.js deployment above when those features are required.

Upload the **contents** of `hostinger-frontend/` (or `build/`) to the website document root, including the generated route folders, `404.html`, `.htaccess`, `robots.txt`, and `sitemap.xml`. The Apache rules serve each pre-rendered route directly, redirect `www` and trailing-slash page URLs to the canonical format, and return the branded `404.html` with an HTTP 404 status for unknown paths.

The `/admin` route is intentionally omitted from the sitemap and marked `noindex` in its HTML and response header. It remains crawlable so search engines can see those directives. These discovery controls do not replace authentication or authorization for the admin API.
