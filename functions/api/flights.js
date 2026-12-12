// Pages Function: live flight search through Amadeus Self-Service API.
// Secrets are configured in Cloudflare Pages, never in the browser or Git.
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}});
const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+"T00:00:00Z"));
export async function onRequestPost({request,env}) {
  if(!env.AMADEUS_CLIENT_ID||!env.AMADEUS_CLIENT_SECRET)
    return json({ok:false,code:"PROVIDER_NOT_CONFIGURED",message:"Live vluchtprijzen zijn nog niet aangesloten. Configureer AMADEUS_CLIENT_ID en AMADEUS_CLIENT_SECRET als versleutelde Cloudflare Pages secrets."},503);
  let body;try{body=await request.json()}catch{return json({ok:false,message:"Ongeldige JSON-invoer."},400)}
  const origins=[...new Set((Array.isArray(body.origins)?body.origins:[]).filter(x=>/^[A-Z]{3}$/.test(x)))].slice(0,6);
  const departure=body.departure,adults=Number(body.adults),children=Number(body.children||0),nights=Number(body.nights||14);
  if(!origins.length||!validDate(departure)||!Number.isInteger(adults)||adults<1||adults>9||!Number.isInteger(children)||children<0||children>9||adults+children>9||!Number.isInteger(nights)||nights<1||nights>30)
    return json({ok:false,message:"Controleer vertrekdatum, luchthavens, reizigers en reisduur."},400);
  const ret=new Date(departure+"T00:00:00Z");ret.setUTCDate(ret.getUTCDate()+nights);
  const returnDate=ret.toISOString().slice(0,10);
  if(returnDate<=departure)return json({ok:false,message:"Terugreisdatum is ongeldig."},400);
  const production=env.AMADEUS_ENV==="production";
  const base=production?"https://api.amadeus.com":"https://test.api.amadeus.com";
  try{
    const tokenResponse=await fetch(base+"/v1/security/oauth2/token",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({grant_type:"client_credentials",client_id:env.AMADEUS_CLIENT_ID,client_secret:env.AMADEUS_CLIENT_SECRET})});
    if(!tokenResponse.ok)return json({ok:false,code:"AUTH_FAILED",message:"Amadeus-aanmelding mislukt. Controleer de API-sleutels en de gekozen omgeving."},502);
    const token=(await tokenResponse.json()).access_token;
    const results=await Promise.all(origins.map(async origin=>{
      const params=new URLSearchParams({originLocationCode:origin,destinationLocationCode:"PMI",departureDate:departure,returnDate,adults:String(adults),children:String(children),currencyCode:"EUR",max:"10"});
      const r=await fetch(base+"/v2/shopping/flight-offers?"+params.toString(),{headers:{authorization:"Bearer "+token}});
      if(!r.ok){const err=await r.json().catch(()=>({}));return {origin,ok:false,error:err.errors?.[0]?.detail||"Aanbieder gaf geen resultaat terug."}}
      const data=await r.json();
      return {origin,ok:true,offers:(data.data||[]).map(o=>({id:o.id,price:Number(o.price?.grandTotal||o.price?.total),currency:o.price?.currency||"EUR",lastTicketingDate:o.lastTicketingDate,validatingAirlineCodes:o.validatingAirlineCodes||[],segments:(o.itineraries||[]).map(it=>(it.segments||[]).map(s=>({from:s.departure?.iataCode,to:s.arrival?.iataCode,departure:s.departure?.at,arrival:s.arrival?.at,carrier:s.carrierCode,flightNumber:s.number,duration:s.duration}))),travelerPricings:o.travelerPricings||[]}))};
    }));
    return json({ok:true,source:"Amadeus Flight Offers Search",environment:production?"production":"test",priceStatus:production?"LIVE_API_RESULT":"TEST_DATA_NOT_LIVE",departure,returnDate,party:{adults,children},results});
  }catch(e){return json({ok:false,code:"UPSTREAM_ERROR",message:"De vluchtleverancier is tijdelijk niet bereikbaar. Probeer het later opnieuw."},502)}
}