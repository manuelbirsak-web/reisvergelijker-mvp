const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

export async function onRequestPost({ request, env }) {
  if (!env.KOMPARE_API_KEY) {
    return json({
      code: "SOURCE_NOT_CONNECTED",
      message: "Live zoeken is nog niet geactiveerd. De Kompare publisher API-sleutel ontbreekt in Cloudflare Secrets."
    }, 503);
  }

  let input;
  try { input = await request.json(); } catch { return json({ message: "Ongeldige JSON-invoer." }, 400); }

  const iso = /^\\d{4}-\\d{2}-\\d{2}$/;
  const adults = Math.max(1, Math.min(12, Number(input.adults) || 4));
  const children = Math.max(0, Math.min(8, Number(input.children) || 0));
  const startFrom = iso.test(input.startFrom || "") ? input.startFrom : undefined;
  const startTo = iso.test(input.startTo || "") ? input.startTo : undefined;
  if (startFrom && startTo && startFrom > startTo) return json({ message: "De vertrekperiode is ongeldig." }, 400);

  const airportCodes = ["ams", "dus", "bru", "ein", "nrn"];
  const airports = Array.isArray(input.airports) ? input.airports.filter(x => airportCodes.includes(String(x).toLowerCase())) : ["ams", "dus", "bru", "ein"];
  const mealMap = { RO: "none", BB: "breakfast", HB: "half_board", FB: "full_board", AI: "all_inclusive" };
  const meals = Array.isArray(input.meals) ? input.meals.filter(x => ["none","breakfast","half_board","full_board","all_inclusive"].includes(x)) : [mealMap[input.board] || "half_board"];
  const durations = Array.isArray(input.durationDays) ? input.durationDays.filter(x => Number.isInteger(x) && x >= 1 && x <= 60).slice(0, 10) : [15];

  const criteria = {
    market: "nl",
    tripType: "charter",
    adults,
    children,
    countries: ["spain"],
    destinations: ["spain_mallorca"],
    ...(startFrom ? { startFrom } : {}),
    ...(startTo ? { startTo } : {}),
    durationDays: durations,
    meals,
    transports: airports.map(x => "flight_" + x),
    sort: "price",
    order: "asc",
    locale: "nl",
    limit: 50,
    offset: 0
  };

  try {
    const upstream = await fetch("https://api.kompare.io/v1/search", {
      method: "POST",
      headers: {
        "authorization": "Bearer " + env.KOMPARE_API_KEY,
        "content-type": "application/json",
        "accept": "application/json"
      },
      body: JSON.stringify(criteria)
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return json({
        code: data.errorCode || "UPSTREAM_ERROR",
        message: data.message || "De reisaanbieder-zoekdienst gaf een foutmelding.",
        upstreamStatus: upstream.status
      }, upstream.status === 401 || upstream.status === 403 ? 502 : upstream.status);
    }
    return json({
      source: "Kompare",
      searchedAt: new Date().toISOString(),
      criteria,
      ...data,
      limitations: [
        "De bron filtert op groepsgrootte, niet op de exacte leeftijd van ieder kind.",
        "De bron bevestigt geen verdeling over twee afzonderlijke kamers of exacte kamercategorieën."
      ]
    });
  } catch {
    return json({ code: "UPSTREAM_UNAVAILABLE", message: "De live reiszoekdienst is tijdelijk niet bereikbaar." }, 502);
  }
}
