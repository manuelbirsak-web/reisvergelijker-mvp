const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store, max-age=0",
    "x-content-type-options": "nosniff"
  }
});

export async function onRequest({ request, env }) {
  if (!env.VOTES_DB) return json({ error: "Stemopslag is niet beschikbaar." }, 503);

  if (request.method === "GET") {
    try {
      const result = await env.VOTES_DB.prepare(
        "SELECT hotel_id, choice, COUNT(*) AS amount FROM hotel_votes GROUP BY hotel_id, choice"
      ).all();
      const votes = {};
      for (const row of result.results || []) {
        if (!votes[row.hotel_id]) votes[row.hotel_id] = { yes: 0, maybe: 0, no: 0, total: 0 };
        votes[row.hotel_id][row.choice] = Number(row.amount) || 0;
        votes[row.hotel_id].total += Number(row.amount) || 0;
      }
      const voterId = new URL(request.url).searchParams.get("voterId") || "";
      let myVotes = {};
      if (voterId && /^[a-zA-Z0-9-]{20,64}$/.test(voterId)) {
        const mine = await env.VOTES_DB.prepare(
          "SELECT hotel_id, choice FROM hotel_votes WHERE voter_id = ?"
        ).bind(voterId).all();
        for (const row of mine.results || []) myVotes[row.hotel_id] = row.choice;
      }
      return json({ votes, myVotes });
    } catch (error) {
      return json({ error: "Stemresultaten konden niet worden geladen." }, 500);
    }
  }

  if (request.method === "POST") {
    try {
      const length = Number(request.headers.get("content-length") || 0);
      if (length > 2048) return json({ error: "Stemverzoek te groot." }, 413);
      const body = await request.json();
      const hotelId = typeof body.hotelId === "string" ? body.hotelId.trim() : "";
      const voterId = typeof body.voterId === "string" ? body.voterId.trim() : "";
      const choice = body.choice;
      if (!hotelId || hotelId.length > 180 || !voterId || !/^[a-zA-Z0-9-]{20,64}$/.test(voterId)) {
        return json({ error: "Ongeldige stemgegevens." }, 400);
      }
      if (!["yes", "maybe", "no"].includes(choice)) {
        return json({ error: "Ongeldige stemkeuze." }, 400);
      }
      await env.VOTES_DB.prepare(
        "INSERT INTO hotel_votes (hotel_id, voter_id, choice) VALUES (?, ?, ?) ON CONFLICT(hotel_id, voter_id) DO UPDATE SET choice = excluded.choice, updated_at = CURRENT_TIMESTAMP"
      ).bind(hotelId, voterId, choice).run();
      const result = await env.VOTES_DB.prepare(
        "SELECT choice, COUNT(*) AS amount FROM hotel_votes WHERE hotel_id = ? GROUP BY choice"
      ).bind(hotelId).all();
      const counts = { yes: 0, maybe: 0, no: 0, total: 0 };
      for (const row of result.results || []) {
        counts[row.choice] = Number(row.amount) || 0;
        counts.total += Number(row.amount) || 0;
      }
      return json({ ok: true, hotelId, counts });
    } catch (error) {
      return json({ error: "Stem kon niet worden opgeslagen." }, 500);
    }
  }

  return json({ error: "Methode niet toegestaan." }, 405);
}
