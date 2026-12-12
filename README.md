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

The MVP now includes a server-side Amadeus flight-search adapter and supplier search links. Real-time Amadeus production data requires provider credentials and explicit production configuration; without credentials the app reports that live search is not configured. Package-holiday inventory still requires approved supplier feeds/API access. The app never invents live availability or prices. See [docs/live-search.md](docs/live-search.md).

## Deploy

Cloudflare Pages project: reisvergelijker.pages.dev. Production branch: main. Static HTML, no build step. See docs/cloudflare-deploy.md.

## Reference acceptance case

The first real-world benchmark is documented in [docs/cases/blau-colonia-sant-jordi-2027.md](docs/cases/blau-colonia-sant-jordi-2027.md). It captures the six-person, two-room Sunweb quote and the equivalence rules required to find the cheapest genuinely comparable booking. The captured total is a historical reference, not a live quote.

## Next stages

1. D1 persistence for search profiles, canonical offers and price evidence.
2. Source adapter contract and capability registry.
3. Configure and validate Amadeus flight API credentials in Cloudflare preview; production remains opt-in because calls beyond the free quota can be billed.
4. Add approved package supplier feeds and a hotel supplier/aggregator after commercial access is available.
4. Package supplier adapters and direct hotel booking integration.
5. Live quote revalidation, expiry and provenance.
