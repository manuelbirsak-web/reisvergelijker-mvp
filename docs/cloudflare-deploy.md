# Cloudflare deployment plan

## Initial deployment

Cloudflare Pages project: reisvergelijker

- GitHub repository: manuelbirsak-web/reisvergelijker-mvp
- Production branch: main
- Build command: none (static HTML)
- Build output directory: /
- Build root: repository root

Every push to main triggers a production deployment. Pull requests can receive preview deployments.

## Current runtime

The MVP is a static HTML application. Its calculator runs in the browser. There is no supplier API integration and no persistent backend yet.

## Next implementation stages

1. Create a D1 database and bind it to Pages Functions.
2. Persist search profiles, canonical offers, price breakdowns and evidence.
3. Add source adapter interface and adapter capability declarations.
4. Integrate one flight API and one hotel supplier/aggregator after account credentials and commercial access are available.
5. Add package supplier adapters, affiliate/deep links and manual quote capture.
6. Add on-demand revalidation and offer expiry.
7. Add source health, error budgets, request tracing and audit history.

## Release gates

An offer may be labelled verified only after a live revalidation confirms the full party, inventory, dates and complete mandatory price. A cached or indicative amount must remain visibly labelled and must not be ranked as a verified bookable deal.
