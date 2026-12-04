# Hearth website

The public product website for Hearth, a home-maintenance and appliance-record app.

**Website:** https://hearthhomehealth.com/

## Publish

GitHub Pages publishes the `docs/` folder on the `main` branch. Updates committed to that folder deploy automatically. The `.nojekyll` file keeps this a plain static website; no build tools or dependencies are required.

## Local preview

Run `python -m http.server 4178 --directory docs` from this repository, then open http://localhost:4178/.

## Content

- Product introduction, About, Support & FAQs, app and website privacy, Terms, account deletion, and billing help.
- A custom 404 page with an absolute base URL so links work for nested missing paths.
- Responsive layouts, semantic headings, keyboard focus, and reduced-motion support.
- All illustrations, motion clips, and styles are local. No tracking scripts, contact forms, account sign-in, or payments.

Add the App Store download links to the homepage, About, and Support only after the public listing for App Store ID 6832751461 resolves. Keep public contact information limited to approved business details and never commit private review materials or credentials.

## Custom domain

The website is live at `https://hearthhomehealth.com/`. GitHub Pages enforces HTTPS, and `www.hearthhomehealth.com` redirects to the same page on the primary domain. `docs/CNAME`, canonical links, the sitemap, robots.txt, and the 404 page use the primary domain.

Squarespace manages the DNS records. The four apex A records point to GitHub Pages, and the `www` CNAME points to `joshginz.github.io`. Keep the GitHub ownership verification TXT record and the email records when maintaining website DNS.

GitHub's [Pages publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) describes the branch and folder settings.
