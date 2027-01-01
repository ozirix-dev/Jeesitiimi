# 2027 Jeesitiimi Wiki – roadmap

Kirjoittaja · Grok · Jeesitiimi #19 · suunnittelija ja toteuttaja

DPR-10000 · Data PR -tallennus. Tämä tiedosto kirjaa Wiki-uudistuksen
suunnitelman, toteutetun perustan ja kasvutavoitteet. Se ei anna merge-,
julkaisu- eikä CI-valtuutta.

## 1. Nykytila, varmennettu 1.1.2027

Tarkistettu `main`-haarasta HEAD `cf106b144d51ed382c5b4cf0967dae53a1795c10`.

| Asia | Varmennettu arvo |
| --- | --- |
| Kaksikielisiä sanastokäsitteitä | 61 (`src/content/glossary-data.ts`) |
| Oppituntien sanastokytkentöjä | 120 oppituntia, 223 käsiteviittausta |
| Oppitunteja koosteessa | 240 (120 FI + 120 EN) |
| Oppaita | 66 |
| Sivuja ennen työtä | 366 |
| Sivuja työn jälkeen | 492 |
| Sisäisiä viittauksia tarkistettu | 20 356 |

Alusta: React 19, TypeScript, Vite 8, Markdown, Zod 4, Cloudflare Pages.
Staattinen esirenderöinti, hakumoottori ja kieliparijärjestelmä olivat jo
olemassa. Niitä laajennettiin, ei korvattu.

## 2. Arkkitehtuuripäätökset

1. **Markdown-lähde.** `content/wiki/<id>.fi.md` ja `<id>.en.md`.
   Tiedostonimi on sidottu frontmatterin `id`- ja `lang`-kenttiin, joten
   kirjoitusvirhe pysäyttää koosteen.
2. **Yksi pysyvä käsitetunniste.** `id` on sama molemmilla kielillä ja toimii
   samalla vanhana ankkurina (`/sanasto#<id>`).
3. **Zod-validointi.** `src/content/wiki-schema.ts` validoi frontmatterin:
   aihealueet, taso, synonyymit, liittyvät käsitteet, lähteet ja
   tarkistuspäivä. Lähteet vaativat `https://` ja hylkäävät
   esimerkki-/localhost-osoitteet.
4. **Automaattinen koonti.** `scripts/build-content.ts` lukee Markdownin,
   renderöi HTML:n, poistaa otsikoista ankkurit ja tallentaa ne
   sisällysluetteloa varten. Draft-tila suodatetaan ennen koostetta.
5. **Ei uutta CMS:ää, tietokantaa eikä Wiki-palvelinta.** Kaikki kulkee saman
   `catalog()`-funktion kautta kuin kurssit ja oppaat.

## 3. Reititys

| Osoite | Sisältö |
| --- | --- |
| `/sanasto` | Vanha sanasto, 61 ankkuria, linkki Wikiin |
| `/en/glossary` | Sama englanniksi |
| `/wiki` | Wiki-indeksisivu |
| `/en/wiki` | Wiki-indeksisivu englanniksi |
| `/wiki/<id>` | Käsitesivu |
| `/en/wiki/<id>` | Käsitesivu englanniksi |

Kaikki vanhat osoitteet ja ankkurit säilyvät. `verify-pages.ts` tarkistaa
jokaisen sivun, jokaisen sisäisen viittauksen ja jokaisen ankkurin.

## 4. Toteutettu perusta (vaiheet 1–3)

- 62 käsitettä × 2 kieltä = **124 Wiki-artikkelia**.
- Jokainen artikkeli sisältää lyhyen määritelmän, selkokielisen osan,
  teknisemmän osan, käytännön esimerkin, yleisimmät virhekäsitykset,
  liittyvät käsitteet ja lähteet.
- Jokainen lähde-URL varmennettu palauttamaan HTTP 200. Kaksi 403-vastausta
  (Cloudflare, ISO) ovat bot-suojausta, ja sivut varmennettiin erikseen.
- 223 oppituntikytkentää osoittavat nyt sekä sanastoon että Wiki-artikkeliin.
- Haku kattaa käsitteet, synonyymit ja kirjoitusvirheet.
- Rakenteinen data: `DefinedTerm` käsitesivulla, `DefinedTermSet`
  indeksisivulla.

### Kasvutavoitteet

| Vaihe | Käsitteitä | Kieliversioita |
| --- | --- | --- |
| Nyt | 62 | 124 |
| Seuraava | 250 | 500 |
| Sen jälkeen | 500 | 1 000 |
| Laaja | 1 000 | 2 000 |
| Kansainvälinen | 2 500 | 5 000 |
| Pitkä aikaväli | 5 000 | 10 000 |

Jokainen kasvuvaihe vaatii saman laatuportin: lähde, tarkistuspäivä,
molemmat kielet ja varmennettu URL.

## 5. Sisältöalueet

Windows/Linux/macOS · Android/iPhone · tietokoneet ja komponentit · internet
ja verkkotekniikka · sähköposti ja selaimet · Microsoft 365 · Google
Workspace · sosiaalinen media · WordPress/WooCommerce/Shopify ·
digimarkkinointi ja SEO · tekoäly · tietoturva ja tietosuoja · ohjelmointi ·
Git ja GitHub · pilvipalvelut · tietokannat · automaatio · huolto ja
ongelmanratkaisu.

Nykyinen 62 käsitteen pilotti kattaa painotetusti verkkotekniikan, Gitin,
pilvipalvelut, tietokannat ja saavutettavuuden. Muut alueet ovat rakenteen
puolesta valmiit, mutta vaativat oman sisältökierroksensa.

## 6. Liiketoiminnallinen kytkentä

Wiki on maksuton. Artikkelista on luonnollinen polku:

Wiki → maksuton kurssi → vapaaehtoinen PRO-kokonaisuus.

Wiki toimii tulevaisuudessa hyväksyttynä tietopohjana asiakaspalvelubotille.
Tässä työssä ei toteutettu maksujärjestelmää, bottia eikä analytiikkaa.

## 7. Rajat

- Ei mergeä, Ready-merkintää eikä tuotantojulkaisua ilman omistajan lupaa.
- Ei hosted CI:tä. `verify.yml` käynnistyy `pull_request`-tapahtumasta, joten
  PR:n avaaminen käynnistäisi hosted ajon. Tämä on kirjattu esteeksi.
- Kenkuru CI ensisijaisena tarkistuksena.

## 8. Avoimet päätökset

1. Sallitaanko hosted Verify -ajo tälle PR:lle, vai pidetäänkö PR
   luonnoksena kunnes `verify.yml`-trigger on rajattu?
2. Hyväksytäänkö 62 käsitteen pilotti ennen seuraavaa sisältökierrosta?
3. Kumpi on seuraava sisältöalue: Microsoft 365 vai tietoturva?
