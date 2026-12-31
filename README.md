# Sven Marko Müller – Ministry website

A bilingual static personal ministry website. The production files are in `dist/` and need no build command or server. Netlify reads `netlify.toml` and publishes `dist/`. All fonts and included photos are in `dist/assets`; newsletters, gallery and translated pages are in the website files.

## Local preview

From the repository root, run `python3 -m http.server 8000 --directory dist` and visit `http://localhost:8000/`. The newsletter signup uses the existing Mailchimp form integration; an actual form submission creates a subscription. Do not submit a test registration with someone else's address.

## Deployment

Connect this GitHub repository to Netlify and choose the Free plan. Publish directory: `dist`; build command: none. Keep the existing ministry and giving site URLs active while the custom domain is configured and checked.
