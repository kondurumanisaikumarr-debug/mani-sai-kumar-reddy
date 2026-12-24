# Konduru Mani Sai Kumar Reddy — AI/ML Portfolio

**Live URL:** https://mani-sai-kumar-reddy.vercel.app/

Responsive React + Vite portfolio configured with SEO metadata, Open Graph tags, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and a custom SVG favicon.

## Personalize your details
- In `src/App.jsx`, update `PROFILE` (`email`, `githubUrl`, `linkedinUrl`, `photoSrc`) and each project's `link` field.
- Optional: add your portrait photo at `public/profile.jpg` and set `photoSrc: '/profile.jpg'`.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Make it visible on Google Search
1. Open [Google Search Console](https://search.google.com/search-console).
2. Choose **URL prefix** and enter: `https://mani-sai-kumar-reddy.vercel.app/`
3. Verify ownership using the **HTML tag** method (add the `<meta name="google-site-verification" ...>` tag to `index.html` and redeploy).
4. Submit `sitemap.xml` under **Sitemaps**.
5. Paste `https://mani-sai-kumar-reddy.vercel.app/` into **URL Inspection** and click **Request Indexing**.
