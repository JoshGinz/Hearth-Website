# Hearth website

The public product website for Hearth, a home-maintenance and appliance-record app.

**Website:** https://hearthhomehealth.com/

## Publish

GitHub Pages publishes the `docs/` folder on the `main` branch. Updates committed to that folder deploy automatically. The `.nojekyll` file keeps this a plain static website; no build tools or dependencies are required.

## Local preview

Run `python -m http.server 4178 --directory docs` from this repository, then open http://localhost:4178/.

## Design

The site is one house. The homepage is a cutaway you scroll through: roof, kitchen, laundry room, basement, foundation. Every other page is another room, with a ceiling beam, a flat wall holding one drawn object, a floor beam, and then the reading. Two pages are outdoors: About shows the house from the front, and the 404 page is the road home at night.

- `docs/house/house.css` holds all styling, `docs/house/house.js` runs the phone menu and the appliances that open, and `docs/house/fonts` and `docs/house/img` hold the typefaces and pictures. Drawings are inline SVG in each page.
- Clay is the light look and Dusk is the dark one. The visitor's device setting picks between them. There is no switch, and nothing is stored in the browser, because the Device storage and Website privacy pages promise that.
- Each page is a complete HTML file, so a change to the header or footer has to be made in all of them.
- The older `styles.css`, `brand.css`, `clay-dusk.css`, `home-motion.*` and most of `docs/brand/` are no longer used by any page. The tab icons still come from `docs/brand/clay-dusk/`. `docs/apple-touch-icon.png` and `docs/favicon.ico` are the Clay app icon.

## Content

- Product introduction, About, Support & FAQs, app and website privacy, Terms, account deletion, refunds, device storage, and the page checkout returns to.
- The app opens `privacy.html`, `terms.html`, `refunds.html`, `cookies.html`, `delete-account.html`, `support.html` and `billing-return.html` by address. Keep those names.
- The wording of App privacy, Terms, Refunds, Device storage and Delete account is tied to the legal version approved in the app. Change their words only together with a new legal version. The app’s release checklist compares whole files, so after a restyle compare the text and take a new snapshot before the next app build.
- `404.html` uses paths that start at the site root, so it works for a missing address at any depth.
- App screens on the homepage show a sample home with fictional records.
- Everything the pages load is served with the site. No tracking scripts, contact forms, account sign-in, or payments.

Add the App Store download links to the homepage, About, and Support only after the public listing for App Store ID 6832751461 resolves. Keep public contact information limited to approved business details and never commit private review materials or credentials.

## Custom domain

The website is live at `https://hearthhomehealth.com/`. GitHub Pages enforces HTTPS, and `www.hearthhomehealth.com` redirects to the same page on the primary domain. `docs/CNAME`, canonical links, the sitemap and robots.txt use the primary domain.

Squarespace manages the DNS records. The four apex A records point to GitHub Pages, and the `www` CNAME points to `joshginz.github.io`. Keep the GitHub ownership verification TXT record and the email records when maintaining website DNS.

GitHub's [Pages publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) describes the branch and folder settings.
