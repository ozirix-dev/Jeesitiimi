import type { Page } from "../../lib/catalog";

const criteria: Record<string, [string, string][]> = {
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
    </fieldset>
  );
}
