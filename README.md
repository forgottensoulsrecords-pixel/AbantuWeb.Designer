# AbantuWeb.Designer — AbantuWeb Refresh

A responsive, static website refresh for AbantuWeb.Designer: a Durban-rooted digital studio with a professional street-culture identity. This first refresh phase replaces the campaign/flyer-led homepage with the Kasi-inspired agency direction while preserving the provided business identity, package information, legal details and WhatsApp/email contact routes.

## Run locally

Open `index.html` in a browser or run:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Current site

- `index.html` — homepage, services, template concepts, character concepts, pricing, about and contact
- `styles.css` — responsive visual system, CSS artwork, reduced-motion support
- `script.js` — accessible mobile navigation, package/optional-extra calculator, WhatsApp enquiry flow
- `template-preview.html` — reserved preview route for the template marketplace (to be implemented in a follow-up)

## Important scope notes

- Template preview links are concepts; no live customisable website builder, customer login, CMS, payment processing, analytics backend or order-management system is included in this static frontend.
- The character drawings on the homepage are CSS concept placeholders, not approved final character artwork or animation frames.
- Package prices, legal/company details, delivery estimates, hosting, domain and payment-provider arrangements should be reconfirmed before launch.
- Translation infrastructure and human-reviewed copy are not yet implemented. English is the current published interface; add locale files and review workflows before advertising multilingual support.
- Keep approved originals and any licensed imagery. Remove or archive unused legacy artwork only after confirming it is not referenced by another live page or required by the owner.

## Suggested next phases

1. Implement and test individual industry template previews.
2. Add approved original character and icon artwork with documented asset provenance.
3. Build real About, Services, Portfolio, How It Works, FAQ and Contact pages as appropriate.
4. Add human-reviewed locales and language navigation.
5. Add backend services only when hosting, authentication, privacy and security requirements are defined.
6. Test keyboard/screen-reader access, mobile layouts, performance and GitHub Pages deployment.
