const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

export async function onRequestPost({ request, env }) {
  if (!env.KOMPARE_API_KEY) return json({ code: "SOURCE_NOT_CONNECTED", message: "Live prijscontrole is nog niet geactiveerd." }, 503);
  let input;
  try { input = await request.json(); } catch { return json({ message: "Ongeldige JSON-invoer." }, 400); }
  const tripIds = Array.isArray(input.tripIds) ? [...new Set(input.tripIds.filter(x => typeof x === "string" && x.length > 0 && x.length <= 120))].slice(0, 20) : [];
  if (!tripIds.length) return json({ message: "Geen geldige reis-ID's ontvangen." }, 400);
  try {
    const upstream = await fetch("https://api.kompare.io/v1/trips/check", {
      method: "POST",
      headers: {
        "authorization": "Bearer " + env.KOMPARE_API_KEY,
        "content-type": "application/json",
        "accept": "application/json"
      },
      body: JSON.stringify({ tripIds })
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return json({ code: data.errorCode || "UPSTREAM_ERROR", message: data.message || "Live prijscontrole mislukt." }, upstream.status === 401 || upstream.status === 403 ? 502 : upstream.status);
    return json({ source: "Kompare", checkedAt: new Date().toISOString(), ...data });
  } catch {
    return json({ code: "UPSTREAM_UNAVAILABLE", message: "Live prijscontrole is tijdelijk niet bereikbaar." }, 502);
  }
}
