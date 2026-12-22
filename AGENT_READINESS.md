# CFO Sutra — agent readiness (phase 1)

## Build and deployment

The existing React interface remains the interactive website. After the CRA build, the generator produces semantic HTML directly from published service, pricing, article and resource content. This is progressive enhancement with a simplified readable initial document, not full React server-side rendering/hydration. React replaces the initial document when it starts. No framework migration or new dependencies.

Netlify serves generated static route indexes and a real 404 page instead of a blanket SPA rewrite. Run from frontend: `yarn build && node scripts/generate-public.mjs && node scripts/verify-public.mjs`.

## Added public machine-readable resources

- /robots.txt (search crawlers permitted; wildcard permits all crawlers including training unless owner chooses explicit restrictions)
- /sitemap.xml (campaign landing pages excluded and marked noindex)
- /llms.txt (existing content retained with canonical links)
- /services.json (read-only catalogue of published services, indicative pricing, contact and resources)
- Unique page metadata and canonical links; service, organisation, article, offer and FAQ structured data.

## Preview acceptance tests

1. Confirm Netlify runs the configured command rather than a dashboard override. Verify direct GET requests return 200 and appropriate content types for the sitemap, robots, llms and catalogue.
2. Verify /pricing, /services/cfo-advisory, an article and each /resources route both with JavaScript disabled and enabled. Check generated URL/trailing-slash handling and canonical consistency; test an unknown route returns 404.
3. With JavaScript enabled, compare desktop/mobile design, quiz, tools, Calendly links, navigation and Netlify Forms configuration. Use test fixtures, not real submissions. Confirm contact form detection and privacy/analytics behaviour.
4. Review all public business claims, pricing, schema and crawler policy with partners.
5. If the Netlify preview passes, merge only with owner approval. Submit sitemap to Google/Bing and monitor indexing.
6. Next: customer-intent pages, validated case studies and read-only qualification tools; then consent-aware enquiry actions. No public write API was added here.

The build-time verification tests generated artifacts only; it is not a browser regression suite.
