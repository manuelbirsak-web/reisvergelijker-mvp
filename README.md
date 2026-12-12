# Reisvergelijker MVP

An equivalence-first travel comparison engine. Compare package holidays with independently booked flights and accommodation using the same trip criteria and the complete corrected total price.

## Current MVP

- Generic search profile: destination, flexible departure window, nights, airports, party size, rooms and board basis.
- Interactive package-versus-separate cost calculator.
- Explicit match checks: hotel, dates, room configuration, board, flight quality, baggage, transfers and conditions.
- Three match levels: identical, equivalent and alternative.
- Evidence fields for source/supplier and verification timestamp.
- Kompare live package-search adapter and seller-side price revalidation endpoints (requires a publisher API key in Cloudflare Secrets).
- Responsive Dutch-language interface.

## Important capability boundary

The live-search adapter is implemented, but it remains inactive until Kompare enables publisher Search API access and the API key is added as the Cloudflare Pages Secret `KOMPARE_API_KEY`. Without that secret, the app reports the missing connection and does not invent prices. Search candidates are not treated as identical matches when child ages, room split or room category cannot be verified.

## Deploy

Cloudflare Pages project: reisvergelijker.pages.dev. Production branch: main. Static HTML, no build step. See docs/cloudflare-deploy.md.

## Reference acceptance case

The first real-world benchmark is documented in [docs/cases/blau-colonia-sant-jordi-2027.md](docs/cases/blau-colonia-sant-jordi-2027.md). It captures the six-person, two-room Sunweb quote and the equivalence rules required to find the cheapest genuinely comparable booking. The captured total is a historical reference, not a live quote.

## Live search integration

See [docs/live-search.md](docs/live-search.md) for provider access, Cloudflare secret setup, search scope and match limitations. The adapter uses Kompare Search API v1 and its seller-side revalidation endpoint. A publisher account and enabled Search API key are required; the public MCP endpoint is not used as a substitute for a website integration.

## Next stages

1. Configure and verify the Kompare publisher API secret.
2. Validate real results and seller-side price checks for the reference group.
3. Add a second supplier/flight source with authorized access.
4. Add persistent search profiles, canonical offers and price evidence if needed.
