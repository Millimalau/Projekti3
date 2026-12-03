// The Movie Database (TMDB) -rajapinta: https://developer.themoviedb.org
// API_KEY tulee tiedostosta config.js, jota EI viedä GitHubiin (ks. .gitignore ja README)
const API_URL = "https://api.themoviedb.org/3";
const KUVA_URL = "https://image.tmdb.org/t/p/w500";
const ELOKUVA_URL = "https://www.themoviedb.org/movie/";
const KORTTEJA_KERRALLA = 8;

// Sivun elementit haetaan jQueryn $-funktiolla
const $listaValinta = $("#listaValinta");
const $lajiValinta = $("#lajiValinta");
const $hakukentta = $("#hakukentta");
const $elokuvatAlue = $("#elokuvat");
const $viesti = $("#viesti");
const $lisaaNappi = $("#lisaaNappi");

let tulokset = [];            // tähän mennessä haetut elokuvat
let sivu = 0;                 // viimeksi haettu TMDB:n sivu (20 elokuvaa / sivu)
let sivuja = 0;               // sivujen kokonaismäärä
let naytettyMaara = KORTTEJA_KERRALLA;
let hakuAjastin = null;       // viivästää hakua, kun kirjoitetaan
let hakuNumero = 0;           // estää vanhan haun vastauksen ylikirjoittamasta uutta

// ---------- Haku rajapinnasta ----------

// Tekee AJAX-kutsun jQuerylla ja palauttaa vastauksen JSON-datana.
// Paikallisesti käytetään config.js:n avainta, Netlifyssä Netlify-funktiota.
async function haeJson(polku, parametrit) {
  try {
    if (typeof API_KEY !== "undefined") {
      // Paikallinen ajo: suora kutsu TMDB:lle
      return await $.getJSON(API_URL + polku, {
        api_key: API_KEY,
        language: "fi-FI",
        ...parametrit
      });
    }
    // Julkaistu versio: kutsu kulkee Netlify-funktion kautta
    return await $.getJSON("/.netlify/functions/tmdb", {
      polku: polku,
      language: "fi-FI",
      ...parametrit
    });
  } catch (vastaus) {
    if (vastaus.status === 401) {
      throw new Error("API-avain ei kelpaa");
    }
    throw new Error("Haku epäonnistui: " + vastaus.status);
  }
}

// Valitsee oikean haun: nimihaku, lajityyppi, suomalaiset tai valmis lista
function haeSivu(sivunumero) {
  const hakusana = $hakukentta.val().trim();
  const laji = $lajiValinta.val();

  if (hakusana) {
    return haeJson("/search/movie", {
      query: hakusana,
      page: sivunumero,
      include_adult: false
    });
  }
  if (laji) {
    return haeJson("/discover/movie", {
      with_genres: laji,
      sort_by: "popularity.desc",
      page: sivunumero,
      include_adult: false
    });
  }
  if ($listaValinta.val() === "suomalaiset") {
    return haeJson("/discover/movie", {
      with_origin_country: "FI",
      sort_by: "popularity.desc",
      page: sivunumero,
      include_adult: false
    });
  }
  return haeJson("/movie/" + $listaValinta.val(), {
    page: sivunumero,
    region: "FI"
  });
}

// Hakee lajityypit rajapinnasta ja lisää ne valikkoon
async function haeLajit() {
  try {
    const data = await haeJson("/genre/movie/list", {});
    $.each(data.genres, function (indeksi, laji) {
      $("<option>").val(laji.id).text(laji.name).appendTo($lajiValinta);
    });
  } catch (virhe) {
    console.error("Lajityyppien haku epäonnistui:", virhe);
  }
}

// Aloittaa uuden haun alusta
async function aloitaHaku() {
  const numero = ++hakuNumero;
  $viesti.text("Ladataan elokuvia...");
  $elokuvatAlue.empty();
  $lisaaNappi.prop("hidden", true);
  tulokset = [];
  sivu = 0;
  sivuja = 0;
  naytettyMaara = KORTTEJA_KERRALLA;

  try {
    const data = await haeSivu(1);
    if (numero !== hakuNumero) return;
    sivu = 1;
    sivuja = data.total_pages;
    tulokset = data.results;
    piirraElokuvat();
  } catch (virhe) {
    if (numero !== hakuNumero) return;
    $viesti.text("Elokuvien haku epäonnistui: " + virhe.message);
    console.error("Elokuvien haku epäonnistui:", virhe);
  }
}

// ---------- Piirtäminen ----------

function piirraElokuvat() {
  const vanhojaKortteja = $elokuvatAlue.children().length;
  $elokuvatAlue.empty();

  if (tulokset.length === 0) {
    $viesti.text("Ei elokuvia valitulla haulla.");
    $lisaaNappi.prop("hidden", true);
    return;
  }

  $viesti.text("");
  $.each(tulokset.slice(0, naytettyMaara), function (indeksi, elokuva) {
    const $kortti = luoKortti(elokuva).appendTo($elokuvatAlue);
    // Vain uudet kortit ilmestyvät häivytysefektillä
    if (indeksi >= vanhojaKortteja) {
      $kortti.hide().fadeIn(600);
    }
  });

  // Nappi näkyy, jos on vielä näyttämättömiä elokuvia tai hakemattomia sivuja
  $lisaaNappi.prop("hidden", naytettyMaara >= tulokset.length && sivu >= sivuja);
}

// Rakentaa yhden kortin jQuery-elementteinä
function luoKortti(elokuva) {
  const $kortti = $("<section>").addClass("card h-100");

  let $kuva;
  if (elokuva.poster_path) {
    $kuva = $("<img>").attr({
      src: KUVA_URL + elokuva.poster_path,
      alt: elokuva.title,
      loading: "lazy"
    });
  } else {
    $kuva = $("<div>").text("Ei julistetta").addClass("ei-kuvaa");
  }
  $kuva.addClass("card-img-top");

  const $runko = $("<div>").addClass("card-body");
  const $tekstit = $("<div>");

  $("<h4>").addClass("card-title").text(elokuva.title).appendTo($tekstit);

  if (elokuva.release_date) {
    $("<p>")
      .addClass("card-vuosi")
      .text(elokuva.release_date.slice(0, 4))
      .appendTo($tekstit);
  }

  const $nappi = $("<a>")
    .addClass("btn btn-sm btn-korostus")
    .attr({
      href: ELOKUVA_URL + elokuva.id + "?language=fi-FI",
      target: "_blank",
      rel: "noopener"
    })
    .text("Siirry elokuvaan");

  $runko.append($tekstit, $nappi);
  $kortti.append($kuva, $runko);
  // Bootstrapin ruudukko vaatii jokaiselle kortille oman sarakkeen
  return $("<div>").addClass("col").append($kortti);
}

// ---------- Tapahtumankäsittelijät (jQueryn on-metodilla) ----------

$listaValinta.on("change", function () {
  $hakukentta.val("");     // lista vaihtuu -> muut valinnat tyhjennetään
  $lajiValinta.val("");
  aloitaHaku();
});

$lajiValinta.on("change", function () {
  $hakukentta.val("");
  // Kun laji on valittu, listavalikko näkyy tyhjänä
  $listaValinta.prop("selectedIndex", $lajiValinta.val() ? -1 : 0);
  aloitaHaku();
});

$hakukentta.on("input", function () {
  $lajiValinta.val("");
  if ($listaValinta.prop("selectedIndex") === -1) {
    $listaValinta.prop("selectedIndex", 0);
  }
  clearTimeout(hakuAjastin);
  hakuAjastin = setTimeout(aloitaHaku, 400);   // haetaan, kun kirjoitus tauolla
});

$lisaaNappi.on("click", async function () {
  $lisaaNappi.prop("disabled", true);
  try {
    // Jos haetut elokuvat eivät riitä seuraavaan kuuteen, haetaan seuraava sivu
    if (naytettyMaara + KORTTEJA_KERRALLA > tulokset.length && sivu < sivuja) {
      const numero = hakuNumero;
      const data = await haeSivu(sivu + 1);
      if (numero !== hakuNumero) return;
      sivu += 1;
      tulokset = tulokset.concat(data.results);
    }
    naytettyMaara += KORTTEJA_KERRALLA;
    piirraElokuvat();
  } catch (virhe) {
    $viesti.text("Lisäelokuvien haku epäonnistui: " + virhe.message);
    console.error(virhe);
  } finally {
    $lisaaNappi.prop("disabled", false);
  }
});

// ---------- Käynnistys ----------
haeLajit();
aloitaHaku();