# Analytics, conversions and Search Console

**Configured:** Google Tag Manager `GTM-M22DW7WN` is set as the default in `nuxt.config.ts` and loads on production builds only (branch `main`). GA4 and Google Ads tags are configured inside GTM.

Nothing else is loaded until IDs are configured. All IDs come from environment variables (see `.env.example`) and are read in `plugins/analytics.client.ts` and `composables/useAnalytics.ts`.

## Options

| Setup | Variables |
|---|---|
| GA4 only | `NUXT_PUBLIC_GA4_ID=G-XXXXXXX` |
| GA4 + Google Ads conversions | add `NUXT_PUBLIC_GOOGLE_ADS_ID=AW-XXXXXXX`, `NUXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL=xxxxxxxx` |
| Google Tag Manager | `NUXT_PUBLIC_GTM_ID=GTM-XXXXXXX` (then configure GA4/Ads tags inside GTM; the direct gtag setup is skipped to avoid double counting) |
| Search Console | `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<content value>` (or verify via DNS on Cloudflare) |

Rebuild after changing any value.

## Events

| Event | When |
|---|---|
| `estimate_cta_click` | Any "Get a Free Estimate" style button (param `label` = location) |
| `service_cta_click` | Estimate buttons on service pages (`label` = service slug) |
| `phone_click`, `sms_click`, `email_click` | Tap on phone, text (SMS) or email links (only exist once contact info is configured) |
| `planner_start`, `planner_step` | Planner started / step changed |
| `planner_submit` | Planner delivered successfully → also fires the Google Ads conversion |
| `contact_form_start`, `contact_form_submit` | Contact form focused / delivered → submit also fires the Ads conversion |
| `painting_quote_start`, `painting_quote_submit` | Painting quote form focused / delivered (`painting_type`) → submit also fires the Ads conversion |
| `navigator_recommendation` | Service finder choice (`service` slug) |

Every event also carries `page_path`. With GTM, a param that an event does not set is reset to `undefined` in the `dataLayer`, so a `label` from an earlier click never leaks into a later event.

Events never include names, phone numbers, emails, ZIP codes, or message text.

In GA4, mark `planner_submit`, `contact_form_submit` and `painting_quote_submit` as key events.

### GTM container setup (`GTM-M22DW7WN`)

1. **Google tag** (GA4 measurement ID `G-…`), trigger *Initialization – All Pages*. Leave GA4 Enhanced Measurement → "Page changes based on browser history events" on: the site is a single-page app after the first load.
2. **Conversion Linker**, trigger *All Pages*.
3. **Data Layer Variables** `label`, `service`, `page_path`, `painting_type` (Version 2).
4. **GA4 Event tag**, event name `{{Event}}`, trigger: Custom Event, regex `^(phone_click|sms_click|email_click|estimate_cta_click|service_cta_click|contact_form_submit|planner_submit|painting_quote_submit|navigator_recommendation)$`, params from the variables above.
5. **Google Ads Conversion tag** (conversion ID + label), trigger: Custom Event, regex `^(contact_form_submit|planner_submit|painting_quote_submit)$`. Optionally a second one for `phone_click`.
6. Test with **Preview** (Tag Assistant) on https://truearmconstruction.com, then **Submit/Publish** the container. Nothing fires until the container is published.

## Consent

California (CCPA/CPRA) generally uses an opt-out model. The site sets Google Consent Mode v2 defaults from `NUXT_PUBLIC_ANALYTICS_CONSENT_DEFAULT` (`granted` by default).
No cookie banner is included, because a banner that does not actually control tags would be misleading. If you add a consent-management platform (CMP):

1. Set `NUXT_PUBLIC_ANALYTICS_CONSENT_DEFAULT=denied`.
2. Have the CMP call `gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' })` after the visitor agrees.
3. Update `pages/privacy-policy.vue` accordingly.
