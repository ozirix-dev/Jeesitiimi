import type { Page } from "../../lib/catalog";
import { paths, labels } from "../../config/site";
export function Info({ p }: { p: Page }) {
  const fi = p.lang === "fi",
    url = paths[p.lang],
    t = labels[p.lang];
  const email = (
    <>
      <a href="mailto:huolto@jeesitiimi.com">huolto@jeesitiimi.com</a>
      <noscript> ({fi ? "osoite" : "email"} huolto {fi ? "(ät)" : "(at)"} jeesitiimi.com)</noscript>
    </>
  );
  return (
    <article className="wrap section narrow rich">
      <h1>{p.title}</h1>
      {p.type === "about" && (
        <>
          <p>
            {fi
              ? "Jeesitiimi on maksuton paikka opetella tietotekniikkaa omassa tahdissa. Aloita oman sivun tekemisestä tai etsi ratkaisu yksittäiseen ongelmaan. Voit opiskella missä päin Suomea tahansa. Kurssit toimivat myös ulkomailla, ja voit vaihtaa suomen ja englannin välillä kesken oppitunnin."
              : "Jeesitiimi offers free, self-paced technology courses and guides. Build a website or solve a specific problem. Study anywhere in Finland or abroad and switch between English and Finnish during a lesson."}
          </p>
          <p>
            {fi
              ? "Sisällöstä vastaa Ossi Rikkola. Ohjeiden yhteydessä voit verrata omaa tulostasi esimerkkiin. Jos ohjelmaversiosi näyttää erilaiselta, kerro meille, missä kohdassa ohje poikkeaa."
              : "Ossi Rikkola maintains Jeesitiimi. Compare your results with the examples. If your version differs, tell us where the instructions diverge."}
          </p>
          <p>
            {fi
              ? "Käytät Jeesitiimin ohjeita omalla vastuullasi. Ennen kuin muutat asetuksia tai poistat tiedostoja, ota tärkeistä tiedostoistasi varmuuskopio."
              : "You follow Jeesitiimi’s instructions at your own risk. Back up your important files before changing settings or deleting files."}
          </p>
          <a href={url.contact}>{t.contact}</a>
        </>
      )}
      {p.type === "contact" && (
        <>
          <p>
            {fi
              ? "Löysitkö virheen? Lähetä sivun julkinen osoite, kieli ja lyhyt kuvaus virheestä osoitteeseen "
              : "Found an error? Send the public page address, language and a short description to "}
            {email}.
          </p>
          <p>
            {fi
              ? "Osoite on sisältöpalautetta ja tietosuojakysymyksiä varten. Emme tarjoa laitehuoltoa tai henkilökohtaista etätukea. Älä lähetä salasanoja, palautusavaimia, tiedostoja tai kuvakaappauksia."
              : "This address is for content feedback and privacy questions. We don’t provide repairs or personal remote support. Please leave out passwords, recovery keys, files and screenshots."}
          </p>
          <a href={url.privacy}>{t.privacy}</a>
        </>
      )}
      {p.type === "privacy" && (
        <>
          <p>
            {fi
              ? "Sivustosta ja henkilötietojen käsittelystä vastaa Jeesitiimi / Ossi Rikkola. Tietopyynnöt ja kysymykset: "
              : "Jeesitiimi / Ossi Rikkola is responsible for this site and personal data. For requests or questions contact "}
            {email}.
          </p>
          <h2>{fi ? "Opiskelu ja tallennus" : "Study and storage"}</h2>
          <p>
            {fi
              ? "Voit opiskella ilman Jeesitiimi-tiliä. Halutessasi selain muistaa kunkin kurssin viimeksi avatun oppitunnin ja itse merkitsemäsi tehtävät tällä laitteella. Tiedot säilyvät, kunnes tyhjennät ne kurssisivulta tai selaimesta. Yhteiskoneella jätä tallennus pois. Hakusanat voivat näkyä osoitteessa ja selaushistoriassa."
              : "No Jeesitiimi account is needed. You can let this browser remember your last lesson in each course and completed tasks until you clear them on a course page or in browser settings. Leave this off on shared devices. Search terms may appear in URLs and browser history."}
          </p>
          <h2>{fi ? "Palvelut ja palaute" : "Services and feedback"}</h2>
          <p>
            {fi
              ? "Sivuston jakelussa Cloudflare voi käsitellä IP-osoitetta, pyydettyä osoitetta, aikaa ja selaintietoja sivuston toiminnan ja suojauksen vuoksi. Sivuston oma koodi ei lataa analytiikkatageja. Selaimen puheääni voi käyttää verkkopalvelua, kun käynnistät kuuntelun. Ulkoisilla palveluilla on omat tietosuojakäytäntönsä."
              : "Cloudflare may process IP addresses, requested URLs, times and browser details for delivery and protection. Our code loads no analytics tags. Your browser may use an online speech service when you start listening. External services have their own privacy policies."}
          </p>
          <p>
            {fi
              ? "Proton Mail välittää palautteen. Lähettäjän osoitetta ja viestiä käytetään palautteen käsittelyyn ja vastaamiseen. Tarpeeton viesti poistetaan käsittelyn jälkeen. Voit pyytää pääsyä tietoihisi, niiden korjaamista tai poistamista ja olla yhteydessä tietosuojavaltuutettuun."
              : "Proton Mail handles feedback. We use your address and message to review and respond to feedback and remove messages when no longer needed. You can request access, correction or deletion and contact the Finnish Data Protection Ombudsman."}
          </p>
          <p>
            {fi
              ? "Tietosuojapyynnössä riittää aluksi lyhyt kuvaus asiasta. Aiempiin yhteydenottoihin liittyvät tietopyynnöt voi lähettää samaan osoitteeseen."
              : "A short description is enough to start a privacy request. For questions about earlier correspondence, use the same address."}
          </p>
        </>
      )}
      {p.type === "start" && (
        <>
          <h2>{fi ? "Haluan oppia" : "I want to learn"}</h2>
          <p>
            {fi
              ? "Aloita Windows-kurssilla, jos tiedostot tai Git ovat uusia. Jos osaat jo muokata HTML-tiedostoa, voit aloittaa julkaisemisesta valmiin esimerkin avulla. Jos osaat jo käyttää Gitiä, kokeile tiimityötä tai GitHub-katselmointia. Jatkokursseilla voit siirtyä suoraan näyttötehtävään. Lopputyössä korjaat sivun ja perustelet julkaisupäätöksen."
              : "Start with Windows if files or Git are new to you. If you already edit HTML, start with the publishing course and its sample page. Already using Git? Try team workflows or code review. You can jump to an assessment on an advanced course. In the capstone you repair a page and justify a release decision."}
          </p>
          <ul>
            <li>
              <a href={url.courses + "#basics"}>{fi ? "Teen ensimmäisen sivuni" : "Build my first site"}</a> ·
              Windows, Git, Cloudflare
            </li>
            <li>
              <a href={url.courses + "#teamwork"}>{fi ? "Harjoittelen tiimityötä" : "Work with a team"}</a> ·
              Git, GitHub
            </li>
            <li>
              <a href={url.courses + "#projects"}>{fi ? "Rakennan oman projektin" : "Build a project"}</a> ·
              JavaScript, Python
            </li>
            <li>
              <a href={url.courses + "#workplace"}>
                {fi ? "Teen monen käyttäjän palvelun" : "Build a multi-user service"}
              </a>{" "}
              · HTTP, SQLite
            </li>
            <li>
              <a href={url.courses + "#maintenance"}>{fi ? "Ylläpidän palvelua" : "Operate a service"}</a> ·
              Docker, CI/CD, {fi ? "palautus" : "recovery"}
            </li>
          </ul>
          <a href={url.courses}>{t.courses} →</a>
          <h2>{fi ? "Koneessa on ongelma" : "My computer has a problem"}</h2>
          <p>
            {fi
              ? "Jos levy ääntelee oudosti, tiedostoja katoaa tai kone ehdottaa alustamista, pysähdy. Älä jatka kirjoittamista levylle. Pyydä tarvittaessa asiantuntijan apua."
              : "If files disappear, a disk makes unusual noises or a format prompt appears, pause. Avoid writing to the disk and seek expert help when needed."}
          </p>
          <a href={url.guides}>{t.guides} →</a>
        </>
      )}
      {p.type === "error" && (
        <p>
          <a href={url.search}>{t.search}</a> · <a href={url.courses}>{t.courses}</a>
        </p>
      )}
    </article>
  );
}
