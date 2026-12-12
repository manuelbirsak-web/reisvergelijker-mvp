# Live search integration

## What works now

- The browser can submit a flight search to `POST /api/flights`.
- The Pages Function calls Amadeus server-side; client credentials are never sent to the browser.
- Up to six selected origin airports are queried for a round trip to PMI.
- Search inputs use the selected departure date, stay length, adults and children.
- External Google Flights searches can be opened per selected airport as a no-key fallback.
- Supplier links open the official Sunweb, Corendon, Prijsvrij and D-reizen sites.

## Amadeus configuration

In Cloudflare Pages > reisvergelijker > Settings > Variables and Secrets, configure the following encrypted secrets for the **preview** environment:

- `AMADEUS_CLIENT_ID`
- `AMADEUS_CLIENT_SECRET`

Set the non-secret variable `AMADEUS_ENV` to `test` for development. The test environment is free within its quota but returns limited/cached test data and must never be labelled live.

For real-time flight search, Amadeus production credentials and explicit production approval are required. Set `AMADEUS_ENV=production` only after reviewing the provider's current quota and pricing. Production calls beyond the free monthly quota can be billed. This project does not enable production mode automatically.

The function returns `priceStatus=LIVE_API_RESULT` only for production responses. Test responses are labelled `TEST_DATA_NOT_LIVE`. A successful API response is not a ticket booking or a final fare guarantee; reprice at the airline/agent before purchase.

## Package holidays and hotels

There is no universal free API that exposes complete, live package-holiday inventory for all providers and exact multi-room occupancy. The UI currently opens supplier sites for manual live verification. Sunweb's affiliate programme is available through TradeTracker and may provide feeds after registration/approval. Travelpayouts live Aviasales search requires provider approval and a verified 50,000 monthly active users; its Data API is cached and is not live search.

Next integration steps:
1. Obtain/approve official supplier feed/API access for package offers.
2. Implement adapters only for feeds whose licence permits price display and deep links.
3. Match exact hotel, room type, room occupancy, board, dates and party before ranking.
4. Revalidate the chosen offer at the supplier. Keep unmatched results labelled as alternatives.

## Cost and fail-closed rules

- No API credentials are committed to Git.
- No production API is enabled by default.
- Missing credentials produce an explicit configuration message, never fabricated prices.
- Cached/test/indicative prices must never be labelled live.
- Search requests are user initiated; do not run background polling.
