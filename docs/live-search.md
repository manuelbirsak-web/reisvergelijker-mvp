# Live package search

## Provider and access

The live package adapter uses Kompare Search API v1 from a Cloudflare Pages Function. The provider documents the publisher API as the supported integration for a website or app.

- API origin: `https://api.kompare.io/v1`
- Search: `POST /search`
- Revalidation: `POST /trips/check` (maximum 20 trip IDs per call)
- Market: `nl`
- Trip type: `charter`
- Currency: EUR for the Dutch market.
- Authentication: publisher bearer key; server-side only.

The public MCP endpoint is for AI assistants. It is not used as an undocumented substitute for the publisher API in this website.

## Cloudflare configuration

Add a Cloudflare Pages Secret named `KOMPARE_API_KEY` to both Preview and Production environments. Never commit the key or expose it in browser JavaScript.

The publisher account must have Search API access enabled by Kompare. Creating a publisher account and accepting its publisher terms/commission agreement are external account actions and are not performed automatically by this repository.

## Search behaviour

`POST /api/search` accepts a constrained search profile and constructs a Dutch-market Mallorca charter search. It filters by:

- party size (adults and children);
- departure date window;
- duration in days;
- selected departure airports (AMS, DUS, BRU, EIN, NRN);
- meal plan.

Results are returned with provider provenance, original booking URL, and source price freshness. Results are not cached by this adapter.

`POST /api/check` revalidates up to 20 visible trips at the sellers' sites through Kompare. A live result is only labelled confirmed when the provider returns status `available` and a checked price.

## Match limitations

The current Kompare search contract accepts the number of children but not each child's age or a per-room occupancy split. It also does not guarantee exact room categories. Therefore results are discovery candidates, not identical matches to the reference case (2 adults + children aged 5 and 9 in one Suite Superior, plus 2 adults in a Superior double). The interface states this limitation and must not calculate savings as an identical/equivalent match without independent room-level confirmation.

## Release gate

- Do not label search cache prices as live-confirmed.
- Keep provider timestamps visible.
- Keep original booking URLs unchanged.
- Do not store or redistribute Kompare search results outside the permitted use.
- Do not deploy to production until the API key is configured and end-to-end search plus revalidation have been tested.
