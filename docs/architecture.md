# Architecture

## Product principle

Compare offers only after evaluating whether they describe the same or a functionally equivalent trip. Hard constraints (hotel identity, dates, room setup and board basis) are evaluated before price ranking.

## Layers

1. Search profile — normalized trip criteria and constraints.
2. Source adapters — supplier-specific API, affiliate feed, direct booking engine or permitted browser adapter.
3. Normalization and product matching — map raw supplier payloads to canonical offers and canonical hotel identities.
4. Price engine — calculate the complete package and separate-booking totals.
5. Revalidation and evidence — refresh price, availability and mandatory components; store source and timestamps.

## Match levels

- Identical: same hotel, dates, room configuration, board basis and all comparison checks.
- Equivalent: hard constraints match, but one or more secondary conditions differ.
- Alternative: one or more hard constraints differ.

## Price formulas

Package total = base price + mandatory fees + local payments + non-included baggage + non-included transfers + airport access cost − optional package-protection value.

Separate total = flights + hotel + board upgrade + baggage + seats + transfers + local taxes + booking fees + airport access + optional separate-booking risk value.

Risk/protection values are user-adjustable decision aids, not supplier charges.

## Data strategy

Prefer contracted B2B/API integrations, official affiliate/partner feeds and direct booking-engine connections. Use deep links where supported. Use browser automation only where permitted. Manual quote entry is the verification fallback.

## MVP boundary

The MVP is a comparison and referral product. It does not combine bookings or collect travel payments. Supplier search adapters and live revalidation are separate integration milestones.
