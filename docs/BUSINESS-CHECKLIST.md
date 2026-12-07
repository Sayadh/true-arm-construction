# Business information checklist

What the owner has supplied, and what is still open. Edit the listed file, then rebuild.
Last reviewed: 2026-11-04.

## Done
- [x] CSLB license #1128503 confirmed active → `license.statusConfirmed: true`, `statusCheckedOn` (`data/company.ts`)
- [x] Legal business name → `legalName`
- [x] Phones: (916) 599-1105 main, calls only → `phone` (was (213) 248-1760 until 2026-11); (213) 248-1273 text only → `textPhone`
- [x] Email → `email`
- [x] Business hours (Mon–Fri 7 AM – 7 PM) → `hours`
- [x] Instagram, Facebook, Google Business Profile → `social`
- [x] Official logo and icon set → `public/images/brand/`, `logo.src`
- [x] Form provider (Formspree, notifications to the company Gmail) → `nuxt.config.ts`
- [x] Review platform ratings (Google, Thumbtack, Yelp, Facebook) → `data/reviews.ts`
- [x] EPA Lead-Safe Certified Firm `NAT-F312370-1` + logo → `data/credentials.ts`

## Open
- [ ] **EPA certificate:** check `NAT-F312370-1` in EPA's firm locator, then set `status: 'confirmed'`; add `issuedOn` / `expiresOn` from the certificate
- [ ] **Yelp URL:** confirm the exact business URL → `data/reviews.ts`
- [ ] **Review numbers:** re-copy ratings and counts monthly, update `checkedOn`
- [ ] **Testimonials:** real quotes (word for word, first name + last initial) → `testimonials`
- [ ] **Privacy policy** reviewed by the owner → `pages/privacy-policy.vue`
- [ ] **Google Ads:** destination for the former "New Construction" campaign (suggested `/services/room-additions`)
- [x] **Google Tag Manager** `GTM-M22DW7WN` → `nuxt.config.ts` (2026-12-07)
- [ ] **Inside GTM:** GA4 tag, Google Ads conversion tags for the lead events, Conversion Linker (`docs/ANALYTICS.md`)
- [ ] **Search Console / Bing Webmaster** verification and sitemap submission (`docs/SEO.md`)
- [ ] Public business address — only if the owner wants one shown → `address`
- [x] Additional service cities (Elk Grove, Roseville, Folsom, Citrus Heights, Rancho Cordova, Davis, Rocklin) with city-specific pages → `data/areas.ts`

## Content to confirm
- [ ] Drywall: repair only, or also new installation? → `drywall-repair`
- [ ] Flooring materials actually installed (LVP, laminate, engineered wood) → `flooring-installation`
- [ ] Epoxy systems and spaces (garage, commercial) → `epoxy-flooring`
- [ ] Fence materials (wood, vinyl, chain link, metal) and gate types → `fences-gates`
- [ ] Room additions: typical scope; plans/permits in-house or partnered → `room-additions`

- [x] Starting prices (painting, kitchen updates, additions, flooring labor, wood fence, small repairs) → `data/pricing.ts`, `/pricing` (2026-11-30)
- [ ] Optional: starting prices for bathrooms, cabinet painting, deck/fence staining, tile, windows → `data/pricing.ts`
- [x] "How much does it cost to paint a house in Sacramento?" article (2026-11-30)
- [ ] Painting: paint brands used, any workmanship warranty, typical timelines (all hidden until confirmed) → `data/painting.ts`, `data/faqs.ts`
- [ ] Off-site: Google Business Profile primary category "Painter" (or add it), Google Ads painting campaign → `/painting`

## Assets
- [ ] Photos of cabinet painting, commercial painting, and deck/fence staining jobs → `npm run media:import`
- [ ] Real photos to replace the homepage stock images (hero slides, service-group tiles,
      "Why choose", process, CTA band) — see below
- [ ] More work photos/videos per service → `npm run media:import` (`docs/ASSETS.md`)
- [ ] Case-study projects with titles, scope, and approved location wording → `data/projects.ts`
- [ ] Other certificates (image/PDF) with issuer, number, and dates → `data/credentials.ts`

## Stock photography (temporary)

The homepage uses licensed stock photos (Unsplash License) from `public/images/stock/` as
atmosphere: hero slideshow, service-group tiles, "Why choose" photo, process section and the
closing CTA band. They are never captioned or presented as True Arm projects.

- [ ] Replace with real project photos as they become available (same file names, or update
      `company.heroSlides` in `data/company.ts` and the `groupImages` map in
      `components/home/HomeServices.vue`).
- [ ] Never move stock photos into `data/projects.ts`, `data/work-media.ts`, or service galleries.

## Never publish without written confirmation
Years in business, project counts, ratings beyond what platforms show, testimonials not copied
from a real review, awards, insurance or bonding claims, warranty terms, prices or financing.
