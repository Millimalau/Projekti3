// Netlify-funktio: välittää haut TMDB:lle ja lisää API-avaimen palvelimella.
// Avain luetaan Netlifyn ympäristömuuttujasta TMDB_API_KEY.

// Sallitut TMDB-polut (muita ei välitetä)
const SALLITUT = /^\/(search\/movie|discover\/movie|genre\/movie\/list|movie\/(now_playing|upcoming|popular|top_rated))$/;

exports.handler = async function (event) {
  const { polku, ...parametrit } = event.queryStringParameters || {};

  if (!polku || !SALLITUT.test(polku)) {
    return { statusCode: 400, body: JSON.stringify({ virhe: "Virheellinen polku" }) };
  }

  const params = new URLSearchParams({
    ...parametrit,
    api_key: process.env.TMDB_API_KEY
  });

  const vastaus = await fetch("https://api.themoviedb.org/3" + polku + "?" + params);
  const data = await vastaus.text();

  return {
    statusCode: vastaus.status,
    headers: { "Content-Type": "application/json" },
    body: data
  };
};