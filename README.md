# Reisvergelijker MVP

An equivalence-first travel comparison engine. Compare package holidays with independently booked flights and accommodation using the same trip criteria and the complete corrected total price.

## Current MVP

- Generic search profile: destination, flexible departure window, nights, airports, party size, rooms and board basis.
- Interactive package-versus-separate cost calculator.
- Explicit match checks: hotel, dates, room configuration, board, flight quality, baggage, transfers and conditions.
- Three match levels: identical, equivalent and alternative.
- Evidence fields for source/supplier and verification timestamp.
- Responsive Dutch-language interface.

## Important capability boundary

This MVP does **not** yet fetch live supplier prices. Supplier APIs, affiliate feeds and browser adapters require commercial access, credentials and source-specific integration. The UI therefore uses explicit price entry and never invents live availability or prices.

## Deploy

Cloudflare Pages is intended to build directly from the main branch. The current version is a static HTML MVP (no build step). See docs/cloudflare-deploy.md.

## Next stages

1. D1 persistence for search profiles, canonical offers and price evidence.
2. Source adapter contract and capability registry.
3. One flight API and one hotel supplier/aggregator after commercial access is available.
4. Package supplier adapters and direct hotel booking integration.
5. Live quote revalidation, expiry and provenance.
