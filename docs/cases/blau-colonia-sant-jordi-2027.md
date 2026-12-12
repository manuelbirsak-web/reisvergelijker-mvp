# Reference case: Blau Colònia Sant Jordi — Mallorca, summer 2027

Status: reference scenario captured; live quote not independently revalidated.
Purpose: first real-world acceptance test for the Reisvergelijker engine.

## User objective

Find the lowest genuinely bookable total price for the exact hotel and room configuration, without silently substituting another hotel, room category, board basis or materially different flight conditions.

## Canonical trip profile

- Destination: Blau Colònia Sant Jordi, Colònia de Sant Jordi, Mallorca, Spain.
- Travel party: 4 adults and 2 children (ages 5 and 9 during the 2027 trip).
- Rooms: 2.
  - Room 1: 2 adults + 2 children; Suite Superior (Sunweb room code in supplied URL: SUIS24SP).
  - Room 2: 2 adults; Superior double room (Sunweb room code in supplied URL: 2PKS23).
- Board: half board (breakfast and dinner).
- Selected dates in supplied quote: outbound 20 August 2027; return 3 September 2027; 14 nights / 15 calendar days.
- Selected airport: Weeze (NRN).
- Outbound: NRN–PMI, Ryanair, scheduled 06:25–08:45 in the screenshot.
- Return: PMI–NRN, Ryanair, scheduled 09:20–11:45 in the screenshot.
- Baggage shown: hand baggage included; checked baggage 0 kg.
- Flight fare shown as non-flexible.
- Transfers, checked baggage, seat selection and insurance are not shown as included in the supplied quote.

## Captured Sunweb benchmark

Source: user-provided Sunweb deep link and three screenshots. This is a historical captured quote, not a live verified price.

| Component | Amount |
|---|---:|
| Room 1 + flights, before discounts | € 8,723.44 |
| Room 2 + flights, before discounts | € 3,997.72 |
| Early-booking discount | -€ 2,203.20 |
| Child discount | -€ 1,519.10 |
| Sunweb payable amount | € 8,998.84 |
| Destination tourist tax shown as payable locally | € 184.80 |
| **Captured total** | **€ 9,183.64** |

The screenshot shows € 1,530.61 per traveller. The tax is shown separately as payable at destination. Recalculate rather than assume this tax remains unchanged when dates, occupancy or the number of nights changes.

## Search flexibility encoded in the supplied URL

- Search window: 26 July through 5 September 2027.
- Month selected: August 2027.
- Stay-length filter: 11–17 days.
- Board: half board.
- Transport: flight.
- Selected price/date identifier points to 19 August 2027, while the screenshots show the selected outbound flight on 20 August. Preserve this discrepancy as source evidence; do not normalize it without checking the live quote.

## Matching rules

### Hard constraints for an identical match
1. Exact hotel identity: Blau Colònia Sant Jordi.
2. Same two-room occupancy: 2 adults + 2 children in room 1; 2 adults in room 2.
3. Same room categories: Suite Superior + Superior double.
4. Half board.
5. Same dates and 14 nights, unless a date-flexible result is explicitly classified separately.
6. Flight itinerary and airport must be compared on a like-for-like basis, or differences must be itemized.

### Secondary conditions to compare explicitly
- Hand baggage dimensions/allowance and checked baggage.
- Seat allocation and fees.
- Flight times, airports and carrier.
- Transfer or rental car.
- Tourist tax and payment location.
- Cancellation/change conditions and flexibility.
- Payment, booking and service fees.

Never rank a cheaper result as equivalent if it uses a different room type, room occupancy, board basis or materially different dates. Show such results as alternatives.

## External market evidence — not directly comparable

A Kompare page indexed 7 December 2026 lists weekly lowest starting prices for two adults. It shows €782 for the week of 16 August 2027, €765 for 23 August and €771 for 30 August, with Sunweb and Corendon among the providers. The page's displayed offers include stays of 3–14 days and its starting prices are for two adults; these values are discovery signals only and must not be extrapolated to this six-person, two-room, 14-night half-board quote.

Source: https://kompare.io/nl/zonvakanties/spanje/mallorca/hotel/blau-colonia-sant-jordi

Corendon's official hotel page describes the hotel and confirms half-board availability and the Suite Superior category, but the page's visible sample price is for a different date and party. It is not a comparable quote for this case.

Source: https://www.corendon.nl/spanje/balearen/mallorca/colonia-sant-jordi/blau-colonia-sant-jordi

## Acceptance criteria for the comparison engine

- Store the Sunweb quote as a dated benchmark with source, capture date and evidence type.
- Search all available dates in the user's date window, not only the selected date.
- Search multiple departure airports where supported; keep airport access costs separate.
- Search package providers and separate hotel + flight combinations.
- Resolve room occupancy and room category before comparing prices.
- Calculate one all-in total for all six travellers, with destination tax and extras itemized.
- Revalidate the winning offer at the supplier before presenting it as bookable.
- Show price freshness and the exact conditions that differ from the benchmark.
- Report savings in euros and percentage only for identical/equivalent matches.

## Important implementation note

The captured Sunweb total is the benchmark to beat, not proof of current availability. The current MVP does not yet have live supplier adapters. Until a supplier returns a fresh quote for the exact occupancy and room types, all comparison results must be labelled indicative or unverified.
