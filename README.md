# Projekti_3_Milli
Projekti 3
# ELokuvien haku sovellus muunneltu

**Tekijä(t):** Milli Haverinen

## Projektisuunnitelma
Suunnitelmana oli tehdä edelliseen projektin pohjalta muunneltu elokuvasovellus. Tunnilla kävimme parin kanssa läpi sovellusta ja omien ja parin havaintojen mukaan tein muutoksia.

### Projektin idea

Sovelluksella pystyy hakea elokuvia TMDB Apia käyttäen sieltä sivulta. Sovelluksellani voi hakea elokuvia nimen mukaan, kategorian tai sitten suositeltuja elokuvia suodattimen mukaan. Sovellus sitten ohjaa TMDB sivulle ja seiltä näkee mistä elokuvan voi nähdä, esim jokin tietty suoratoistopalvelu.

### Suunnitellut toiminnot

Listaa vähintään kolme sovellukseesi suunniteltua toimintoa:

- Hae ja selaa elokuvia
- Elokuvat korteissa ja linkki elokuvan sivulle
- Suodata elokuvia esim. suosituimmat elokuvat (lisätty suomalaiset elokuvat)
- Responsiivinen koneella ja puhelimella
- Suodata elokuvia lajityypin mukaan

### Rautalankamalli / luonnos

Piirsin rautalankamallin sen mukaan miltä finnkinon sovellus olisi näyttänyt, mutta muuten sain samanlaisen tähän, mutta en tuota kalenteria. 
Suunnittelin ulkönäön samanlaiseksi kuin todolistani näytti niin oli helpompi käyttä vähän samoja elemnttejä.


Esimerkki kuvan lisäämisestä:

![(img.jpg/Suunnitelma_leffasovellus.jpeg)]

## Verkkolinkit

- **Julkaistu sovellus:** [https://projekti3-z9fd.netlify.app]
- **GitHub-repositorio:** [https://github.com/Millimalau/Projekti3.git]
- **Projektin videoesittely:** [https://www.loom.com/share/508814c5c8d74a97884ff2dd9d82ce6c]

## Tietoja sovelluksesta

**[Elokuva sovellus]** on verkkosovellus, jolla pystyy hakemaan elokuvia mitä voisi katsoa. Sovelluksesta voi saada ideaa mitä katsoa seuraavaksi. 
Sovelluksella pystyy myös hyvin selvittämään mistä kyseisen elokuvan näkee, kun nykyää on niin paljon erilaisia suoratoistopalveluita.


## Teknologiat


- HTML – sivun rakenne
- CSS – oma ulkoasu (väriteema, korttien tyylit)
- Bootstrap 5 – UI-kirjasto: ruudukko (row/col), lomakekentät ja napit
- jQuery – DOM-skriptaus (`$()`, `.on()`, `.append()`, `.text()`), AJAX-haut (`$.getJSON()`) ja häivytysefekti (`.fadeIn()`)
- TMDB API – elokuvadata
- Netlify Functions – palvelinfunktio, joka lisää API-avaimen hakuun, jotta avain ei näy selaimessa tai GitHubissa

## Sovelluksen käyttö

Kirjoita lyhyet käyttöohjeet sovellukselle.

1. Avaa julkaistu sovellus yllä olevasta linkistä.
2. Hae elokuvaa nimellä tai selaa elokuvia suodattimien mukaan
3. Klikkaa "Siirry elokuvaan" -nappia, niin TMDB:n sivu aukeaa ja näet lisätietoja sekä sen, mistä elokuvan voi katsoa
4. Paina "Näytä lisää" nähdäksesi lisää elokuvia


## Sovelluksen käynnistäminen paikallisesti

Julkaistussa Netlify-versiossa avain on tallennettu Netlifyn ympäristömuuttujaan `TMDB_API_KEY`, ja haut kulkevat funktion `netlify/functions/tmdb.js` kautta.

Tiedosto config.js on lisätty .gitignore-tiedostoon, jotta avain ei päädy julkiseen repositorioon.

## Kuvakaappaukset

Lisää tähän vähintään yksi kuvakaappaus toimivasta sovelluksestasi.

Esimerkki kuvan lisäämisestä:

![(img.jpg/SOvellus.png)]

## Tunnetut virheet / puutteet

- Julkaistu sivu on jaettu Netlifyn Share-linkillä.
- Sovellus tarvitsee API-avaimen, joten paikallinen ajo vaatii oman `config.js`:n.


## Oma arvio ja oppimisen reflektointi

Pohdi työtäsi ja oppimisprosessiasi.

Tämä oli kiva tehdä jo olemassa olevaan sovellukseen. Ei tarvinnut lähteä ihan alusta suunnittelemaan. ELokuvakortit oli helpompaa saada bootstrapin avulla, koska ne sai muokattua mieleisemmäksi. Eli kohdallani sain ne pienemmän kokoiseksi ja paremmin mahtumaan näytölle. Julkaisin sovelluksen tällä kertaa Netlifyssä joten sovelluksen saa suoraan käyttöön kun avain on Netlifyn ympäristömuuttujassa. Kansiopolkujen kanssa oli alkuun haasteita, kun tein niitä vähän väärin, mutta sain korjattua. Yleisesti se mitä jQueryllä sai ns. aikaseksi oli, että saman asian sai tehtyä hieman lyhyemmällä tavalla.

- Oma arvio projektista: **8/10 pistettä**

## Lähteet ja kiitokset

Listaa kaikki projektissa käyttämäsi lähteet, tutoriaalit, kuvat ja koodiesimerkit.

Jos käytit ChatGPT:tä, GitHub Copilotia tai muuta tekoälytyökalua, mainitse se tässä ja kerro lyhyesti, miten se tuki työskentelyäsi.


- TMDB-rajapinta ja dokumentaatio: https://developer.themoviedb.org
- [Kuvalähde](https://unsplash.com/s/photos/movie) popcorn kuva palkissa. Kuvan julkaisija: Andrii Solok
- Käytetty tekoälytyökalu: Claude
  - Miten työkalua käytettiin: Tässä projektissa Claude auttoi muuttamaan sovelluksen jQueryllä toteutetuksi, rakentamaan lajityyppi- ja suomalaiset elokuvat 
  - Auttoi Netlifyn käytössä.

  ## Lisenssi
EI ole.

