import type { Page } from "../../lib/catalog";

const criteria: Record<string, [string, string][]> = {
  "ai-project": [
    ["Vähintään kahdeksan yksilöityä väitettä.", "Log eight individual claims."],
    ["Oikeat lähdetunnukset.", "Use the correct source codes."],
    ["Vanhentunut tieto on erotettu voimassa olevasta.", "Distinguish superseded and current details."],
    ["Vahvistamaton lupaus on tunnistettu ja käsitelty oikein.", "Identify and handle an unsupported promise."],
    ["Verkkokutsu täyttää pituusrajan ja sisältää osallistumisohjeen.", "Meet the web invitation limit and include instructions."],
    ["Muistutus on toimiva ja enintään 160 merkkiä.", "Make the reminder usable in at most 160 characters."],
    ["Aloittelija saa vastauksen laitteesta ja sopivista pajoista.", "Answer the beginner’s questions about devices and suitable workshops."],
    ["Kolmen hengen vastaus huomioi kaikki soveltuvat pajat ja paikkatilanteen ajankohdan.", "List all suitable workshops for three with a snapshot time."],
    ["Kapasiteetti ja varaukset on johdettu riveistä.", "Calculate capacity and bookings from the rows."],
    ["Vapaat on tarkistettu kahdella tavalla.", "Check remaining seats in two ways."],
    ["Varausaste ja kävijämäärän epävarmuus on selitetty.", "Explain occupancy and uncertainty about unique visitors."],
    ["Alkuperäinen versio säilyy.", "Preserve the first version."],
    ["Muuttuneet faktat on jäljitetty.", "Trace all changed facts."],
    ["Aikojen yhteensopivuus on tarkistettu laskemalla.", "Calculate whether the times fit."],
    ["Järjestäjän kysymys ratkaisee epäselvyyden.", "Ask the organiser a question that resolves the uncertainty."],
    ["Julkaisupäätös perustuu näyttöön.", "Support your publication decision with evidence."],
    ["Kaksi ohjetta on vertailtu samalla mittarilla.", "Compare two prompts using the same measure."],
    ["Lukijapalautteesta seurasi perusteltu muutos.", "Use reader feedback to make an explained revision."],
    ["Työ on siistitty tunnisteista.", "Remove all unnecessary identifiers."],
    ["Näytössä selitetään sekä luku että lähde omin sanoin.", "Explain a number and a source in your own words."],
  ],
  "codex-project": [
    ["Alkuperäinen kutsu toimii.", "Keep the original call working."],
    ["Ryhmä mahtuu myös tasan.", "Accept a group that fits exactly."],
    ["Väärät ryhmäkoot hylätään.", "Reject invalid group sizes."],
    ["Suljetut pajat rajataan oikein myös ryhmän kanssa.", "Handle closures and group size together."],
    ["Virheelliset sulut hylätään sovitulla tavalla.", "Reject invalid closure inputs as specified."],
    ["Kaikki 12 lähtötestiä ovat mukana.", "Keep all twelve original tests."],
    ["Vähintään kuusi omaa ryhmätestiä.", "Add at least six group tests."],
    ["Vähintään neljä omaa sulkutestiä.", "Add at least four closure tests."],
    ["Molemmista laajennuksista on ensin epäonnistunut koe.", "Demonstrate an initial failure for each extension."],
    ["Puhdas toimituskopio on ajettu ja kokeiden määrä täsmää.", "Run a clean copy with the expected number of tests."],
    ["Virheellinen ohitettava rivi havaitaan.", "Detect errors even in filtered rows."],
    ["Syötteet, CSV ja lähtötestit säilyvät.", "Keep inputs, CSV and original tests unchanged."],
    ["Järjestys ja vapaiden paikkojen merkitys on osoitettu käsin lasketulla vertailulla.", "Check ordering and available seats by hand."],
    ["Ohje ja sallittu työalue on nimetty.", "Identify the instructions and permitted workspace."],
    ["Muutosluettelo ja katselmoinnin tekijä on ilmoitettu.", "Name the changes and the reviewer."],
    ["Yksi hylätty ehdotus on perusteltu ja löydökset käsitelty.", "Justify one rejected suggestion and address findings."],
    ["Ohjeella voi toistaa ajon.", "Provide reproducible instructions."],
    ["Versio, rajoitukset ja palautusreitti yksilöity.", "Identify the version, limitations and recovery procedure."],
    ["Uusi syöte johdetaan ja kokeillaan.", "Derive a new example by hand and run it."],
    ["Oppija selittää oman ratkaisunsa sekä vaihtuneen vaatimuksen vaikutuksen.", "Explain your solution and the impact of a changed requirement."],
  ],
  "container-demo": [
    ["Tarkistin Dockerin kohteen ja projektinimen.", "I checked the Docker target and project name."],
    ["Rajasin kirjoitukset ja vaihdoin käyttäjän.", "I limited writes and changed the user."],
    ["Jäljitin molemmat portit.", "I traced both ports."],
    ["Havaitsin healthy-tilan ja käyttäjän 65534.", "I observed healthy status and user 65534."],
    [
      "Testasin etusivun kahdesta isäntäportista vuorotellen.",
      "I tested the home page on two host ports in turn.",
    ],
    [
      "Varmistin pysäytyksen koodilla 0 ja kirjasin tulokset.",
      "I verified exit code 0 on shutdown and recorded the results.",
    ],
  ],
  "gate-demo": [
    ["Toistin väärän hyväksynnän.", "I reproduced the incorrect approval."],
    ["Hylkäsin puuttuvan ja vääräntyyppisen testituloksen.", "I rejected missing and mistyped test results."],
    ["Tarkistin paketin ja esikatselun tunnukset.", "I checked the package and preview identifiers."],
    ["Sidoin luvan oikeaan versioon.", "I bound approval to the correct version."],
    ["Erotin puuttuvan mittauksen viasta.", "I distinguished missing data from failure."],
    [
      "Todistin kaksi uutta päätöstä ja kaikki 14 testiä läpäisivät.",
      "I verified two new decisions and all 14 tests passed.",
    ],
  ],
  "restore-demo": [
    ["Yhdistin työn 8 virheen hälytykseen.", "I linked the job 8 failure to the alert."],
    ["Palautin puhtaan kopion erilliseen kantaan.", "I restored a clean copy to a separate database."],
    ["Tarkistin rakenteen ja tunnukset.", "I checked the structure and identifiers."],
    ["Testasin uusinnan ja ristiriidan.", "I tested a retry and a conflict."],
    ["Laskin katkon ja tietohävikin.", "I calculated downtime and data loss."],
    [
      "Pysäytin vajaan palautuksen ja perustelin avaamisehdot.",
      "I stopped an incomplete recovery and justified reopening conditions.",
    ],
  ],
  "shift-demo": [
    ["Toistin kaksi tallennusta samasta versiosta.", "I reproduced two saves from the same version."],
    [
      "Testasin virheellisen syötteen ja vanhan version erikseen.",
      "I tested malformed input separately from a stale revision.",
    ],
    [
      "Tarkistin, ettei ristiriita muuta tietokantariviä.",
      "I verified that a conflict leaves the row unchanged.",
    ],
    [
      "Vahvistin uuden päätöksen käsin molemmilla kielillä.",
      "I confirmed the new decision manually in both languages.",
    ],
    ["Kokeilin kolmatta ryhmää kolmessa välilehdessä.", "I tested a third team across three tabs."],
    ["Ajoin testit Git-paketin puretulla kopiolla.", "I ran checks on the extracted Git archive."],
  ],
  "loan-demo": [
    ["Varmistin lomakkeen lähettämät numerotyypit.", "I verified numeric types in the form request."],
    [
      "Erottelin syötevirheen ja riittämättömän varaston.",
      "I distinguished invalid input from a stock shortage.",
    ],
    [
      "Tarkistin molemmat saldot ja lainojen määrän hylkäyksen jälkeen.",
      "I checked both balances and the loan count after rejection.",
    ],
    [
      "Osoitin, että ensimmäinen laina säilyi uuden yrityksen epäonnistuessa.",
      "I showed that the first loan survived a failed attempt.",
    ],
    [
      "Testasin uuden toimituserän molemmilla kielillä.",
      "I tested the changed initial stock in both languages.",
    ],
    [
      "Kirjasin paketin tunnisteen ja muistikannan rajoitukset.",
      "I recorded the archive revision and the limits of in-memory storage.",
    ],
  ],
  "board-demo": [
    ["B:n suora osoite palauttaa oikean näkymän.", "A direct link restores gate B."],
    [
      "Testasin uuden D-portin ennen lähtöä ja sen lisäämisen jälkeen.",
      "I tested gate D both empty and with a departure.",
    ],
    [
      "Varmistin tasatilanteiden järjestyksen ja alkuperäisen aineiston.",
      "I verified the tie-break order and unchanged source.",
    ],
    [
      "Testasin ristiriitaisen linkin ja tyhjän tilan viestin.",
      "I tested a conflicting link and the empty state message.",
    ],
    [
      "Käytin näppäimistöä sekä selaimen paluu- ja etenemistoimintoja.",
      "I used the keyboard and browser history in both directions.",
    ],
    [
      "Kirjasin kapean näkymän tuloksen ja testaamatta jääneet tilanteet.",
      "I recorded the narrow viewport result and untested conditions.",
    ],
  ],
  "inventory-demo": [
    ["Säilytin vertailuaineiston muuttumattomana.", "I preserved the baseline."],
    [
      "Löysin muuttuneen sisällön samasta tiedostokoosta huolimatta.",
      "I detected changed content despite equal sizes.",
    ],
    ["Todensin erot molempiin suuntiin.", "I verified differences in both directions."],
    ["Testasin piilotetun nimen hakasulkeineen.", "I tested a hidden name containing brackets."],
    ["Varmistin koodit 0, 1 ja 2 erillisissä ajoissa.", "I verified codes 0, 1 and 2 in separate runs."],
    ["Osoitin, mitä pelkkä sisäinen testi ei havaitse.", "I demonstrated what the built-in test misses."],
  ],
  "ledger-demo": [
    [
      "Tarkistin kelvottomat rivit ja saman tunnuksen korjatun pyynnön.",
      "I tested invalid records and a corrected request with the same ID.",
    ],
    ["Erotin uusinnan ristiriidasta.", "I distinguished a retry from a conflict."],
    ["Peruutus vapauttaa paikat vain kerran.", "A cancellation restores seats only once."],
    ["Tarkistin aktiiviset tunnukset saldon lisäksi.", "I checked active IDs as well as availability."],
    [
      "Testasin uuden kapasiteetin ja tapahtumajärjestyksen.",
      "I tested the changed capacity and event order.",
    ],
    ["Selitin yhden ajon tilan rajat.", "I explained the limits of per-run state."],
  ],
  "routes-demo": [
    [
      "Varmistin jäsennysvirheen ja päällekkäisen lähteen.",
      "I verified a syntax error and a duplicate source.",
    ],
    [
      "Mukana ovat kaikki kirjanmerkit ja sääntöjen lähtöpolut.",
      "The report covers bookmarks and all rule sources.",
    ],
    ["Testasin puuttuvan ja silmukkaan jäävän uuden polun.", "I tested a missing and a looping new path."],
    ["Erotin ketjun puuttuvasta päätepisteestä.", "I distinguished a chain from a missing destination."],
    [
      "Tarkistin koodin ja kohteen myös korjatusta säännöstä.",
      "I checked the corrected rule's status and destination.",
    ],
    ["Luettelin palvelussa vielä vaadittavat havainnot.", "I listed the remaining live checks."],
  ],
  "audit-web": [
    ["Otsikot kertovat kolmen reitin rakenteen.", "Headings outline all three trails."],
    ["Jokainen hyppylinkki vie omaan kohteeseensa.", "Each jump link reaches a unique target."],
    ["Kenttien nimet ja kohdistus toimivat näppäimistöllä.", "Labels and keyboard focus work together."],
    ["Kirjasin kapean näkymän ja suurennuksen tulokset.", "I recorded narrow viewport and zoom results."],
  ],
  matrix: [
    ["Syötteet on kirjattu alkuperäisessä muodossaan.", "I recorded inputs in their original form."],
    ["Ennustin jokaisen tuloksen ennen ajoa.", "I predicted each result before running the test."],
    ["Tarkistin kapasiteetin molemmat puolet.", "I tested both sides of the capacity limit."],
    ["Virhe korvaa aiemman onnistumisviestin.", "An error replaces an earlier success message."],
  ],
  "report-data": [
    ["Molemmat komennot lukivat saman lähteen.", "Both commands read the same source."],
    ["Varmistin rivitunnukset ja summan.", "I verified row identifiers and the total."],
    ["Raportoin poikkeamat erikseen.", "I reported rejected rows separately."],
    [
      "Erotin tyhjän valinnan puuttuvasta tiedostosta.",
      "I distinguished an empty selection from a missing file.",
    ],
  ],
  "dns-incident": [
    ["Laskin vanhan välimuistivastauksen aikarajan.", "I calculated when the old cached answer expires."],
    ["Erotin DNS-, TLS- ja HTTP-havainnot.", "I separated DNS, TLS and HTTP observations."],
    ["Vertasin suoraa osoitetta omaan nimeen.", "I compared the direct and custom addresses."],
    ["Nimesin palautuksen ehdot ja uusintakokeet.", "I specified rollback conditions and retests."],
  ],
  rollback: [
    ["Käytin epäonnistuvaa testiä ennen korjausta.", "I ran a failing test before the fix."],
    ["Kirjasin testatun version ja paketin tunnisteet.", "I recorded the tested revision and artifact ID."],
    ["Tarkistin palautuskohteen yhteensopivuuden.", "I checked rollback compatibility."],
    ["Nimesin vastuuhenkilön ja kriittiset testit.", "I named the owner and critical checks."],
  ],
  "api-test": [
    ["Varmistin tuntemattoman tunnuksen käsittelyn.", "I verified unknown identifiers."],
    ["Testasin viimeisen paikan ja uuden yrityksen.", "I tested the final seat and a repeat request."],
    ["Tarkistin koko taulun lopputilan.", "I checked the entire final table."],
    [
      "Osoitin testin havaitsevan rikotun ehdon.",
      "I demonstrated that the test catches the altered condition.",
    ],
  ],
  defence: [
    ["Kirjasin lähtöversion ja ympäristön.", "I recorded the starting revision and environment."],
    ["Toistin molemmat viat ennen muutosta.", "I reproduced both faults before editing."],
    ["Erotin korjaukset kahteen Git-tallennukseen.", "I separated the fixes into two commits."],
    ["Varmistin vanhan kirjanmerkin ja sisäisen linkin.", "I verified the old bookmark and internal link."],
    ["Vertasin kaikkia kymmentä syötettä odotuksiin.", "I compared all ten inputs against expectations."],
    ["Testasin näppäimistön ja 320 pikselin näkymän.", "I tested keyboard use and a 320-pixel viewport."],
    [
      "Tarkistin paketin alkuperän ja kokeilin sen sisältöä.",
      "I verified the archive source and tested its contents.",
    ],
    [
      "Perustelin julkaisupäätöksen ja palautusehdot.",
      "I justified the release decision and rollback conditions.",
    ],
    [
      "Kokeilin kolmen paikan rajaa ja päivitin ohjeen.",
      "I tested the three-seat limit and updated the label.",
    ],
    [
      "Kirjoitin toiselle ylläpitäjälle toistettavat ohjeet.",
      "I wrote reproducible instructions for another maintainer.",
    ],
  ],
};

export function Evidence({ p }: { p: Page }) {
  const items = criteria[p.key],
    fi = p.lang === "fi";
  if (!items) return null;
  return (
    <fieldset className="evidence">
      <legend>{fi ? "Oman työn arviointi" : "Self-assessment"}</legend>
      <p>
        {fi
          ? "Merkitse vain kohdat, joista sinulla on näyttöä. Valintoja ei tallenneta."
          : "Check only items you can demonstrate. Selections are not saved."}
      </p>
      {items.map(([a, b]) => (
        <label key={b}>
          <input type="checkbox" autoComplete="off" />
          {fi ? a : b}
        </label>
      ))}
      <output hidden></output>
      {(p.solution || p.key === "ai-project" || p.key === "codex-project") && (
        <a hidden download={p.key + "-" + p.lang + ".md"}>
          {fi ? "Lataa luovutuspohja valinnoillasi" : "Download handover template with your checks"} ↓
        </a>
      )}
    </fieldset>
  );
}
