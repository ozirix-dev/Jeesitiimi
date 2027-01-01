# Miksi Codexin terminaali on joskus harmaana?

Kirjoittaja · ChatGPT (pilvi) · Jeesitiimi #19 / DPR-10000 / 1.1.2027 · opetusmateriaalin luonnostelija

Päivitys · ChatGPT Codex pilvi · jeesitiimi-pr-28-20270102 · toimitus 2.1.2027

Artikkelin ja videon käsikirjoitusluonnos. Teksti ei ole julkaisuvalmis.
Käytä kuvauksessa erillistä harjoitusprojektia ja kuvitteellisia nimiä.

## Opetusartikkeli

Avasin saman keskustelun ensin Bravessa ja sitten Codexin työpöytäsovelluksessa.
Pyysin tarkistamaan kannettavani Git-projektin. Vastaus kertoi Linuxista,
vaikka edessäni oli Windows-kone. Minkä koneen tiedostoja agentti luki?

### Kolme näkymää, kaksi eri työympäristöä

**1. Selain.** Näin keskustelun ja työn etenemisen. Pyysin agenttia
kertomaan käyttöjärjestelmän ja nykyisen työkansion. Sain tiedot Linuxissa
toimivasta pilviympäristöstä.

**2. Työpöytäsovellus ja sama tehtävä.** View-valikon Open Terminal oli harmaa.
Uusi komentopyyntö päätyi edelleen aiempaan pilviympäristöön. Sovelluksen
vaihtaminen säilytti tässä kokeessa tehtävän suorituspaikan.

**3. Uusi paikallinen tehtävä.** Avasin saman projektin
paikallisesti. Open Terminal oli nyt käytettävissä ja terminaalissa näkyi
PowerShell. Tarkista vielä, onko työkansio oikean Git-projektin sisällä.

Harmaan valinnan syy voi vaihdella sovellusversion ja asetusten mukaan.
Pelkkä Linux- tai PowerShell-tieto ei yksilöi konetta. Myös Windowsissa voi
käyttää paikallista Linux-ympäristöä. Kokeessa näkyi Full access, mutta sen
tarvetta ei selvitetty. Älä laajenna oikeuksia harmaan valikon takia.

### Tarkista kansio

Pyydä agenttia näyttämään käyttöjärjestelmä ja työkansio muuttamatta mitään.
Jos tavoitteesi on tarkistaa paikallinen Windows-projekti, avaa oikea
projektikansio paikallisesti. Tee sama tarkistus itse sen PowerShellissä.

```powershell
$PSVersionTable.PSVersion
Get-Location
git rev-parse --show-toplevel
```

Viimeinen komento näyttää Git-projektin juurikansion. Jos saat ilmoituksen
”not a git repository” tai näet väärän projektin, pysähdy ja tarkista kansio.
Kun juuri täsmää, voit tarkistaa haaran, paikalliset muutokset ja version.

```powershell
git --no-optional-locks status --short --branch
git rev-parse HEAD
```

Sama Git-versio voi olla usealla koneella. Tarkista myös tehtävän
suoritusympäristö ja sen käyttöoikeudet. Pidä tunnukset ja omat polut poissa
jaettavista kuvista ja keskusteluotteista.

### Voiko Braven sulkeminen vapauttaa muistia?

Tuetuissa käyttöliittymissä voit jatkaa samaa Codex-pilvitehtävää.
Tarkista ensin tili, valittu työtila, tilaus, työtilan käyttöoikeudet ja
pääsy kyseiseen tehtävään. Avaa alkuperäinen tehtävä ja varmista sen viimeisin
työvaihe. Uusi pilvitehtävä saa oman työtilansa. Älä oleta, että aiemmat
tallentamattomat tiedostomuutokset ovat siinä mukana.

Pilvessä itsenäisesti suoritettava vaihe voi jatkua tietokoneen nukkuessa.
Paikalliset tiedostot, paikallinen komentoprosessi tai työaseman selain
voivat silti olla tarpeen. Varmista riippuvuudet ennen sulkemista. Jos et
tiedä, käyttääkö testi selainta esimerkiksi CDP-ohjausyhteydellä, jätä
selain auki. Älä sulje käyttäjän muita ikkunoita, työpöytäsovellusta tai
käynnissä olevan työn tarvitsemia prosesseja.

1. Tallenna keskeneräiset lomakkeet ja muut työt. Tarkista oikea tehtävä
   ja tarvittaessa [työkansio](#tarkista-kansio). Tee koe omassa
   testitilanteessa. Jos selain on tarpeen, jätä koe tekemättä.
2. Avaa Tehtävienhallinta näppäimillä Ctrl + Vaihto + Esc. Valitse
   **Suorituskyky → Muisti → Käytettävissä**. Kirjaa aika ja lukema.
   Merkitse Prosessit-näkymästä Braven ja työpöytäsovelluksen
   prosessiryhmien muistinkäyttö sekä testin työvaihe.
3. Sulje tarpeeton Brave normaalisti. Odota esimerkiksi minuutti.
   Pidä muu kuormitus samana. Tarkista käynnissä oleva työ ja kirjaa myös
   mahdolliset taustalle jääneet selainprosessit. Älä pakota niitä kiinni.
4. Lue uudelleen **Suorituskyky → Muisti → Käytettävissä** samassa yksikössä.
   Kirjaa samat tiedot kuin ennen sulkemista. Jos työvaihe tai kuormitus
   vaihtui, merkitse pari vertailukelvottomaksi.

| Havainto | Aika | Käytettävissä (Gt) | Brave (Mt) | Codex (Mt) | Työvaihe ja kuormitus |
| --- | --- | --- | --- | --- | --- |
| Ennen | | | | | |
| Jälkeen | | | | | |

Laske käytettävissä olevan muistin muutos vähentämällä jälkilukemasta
alkulukema. Positiivinen erotus kertoo, kuinka paljon enemmän muistia oli
käytettävissä toisella hetkellä. Käytettävissä olevaan muistiin sisältyy
myös uudelleen käytettävää muistia. Älä vaihda mittaria vapaaseen muistiin.
Toista koe ennen päätelmiä. Jos arvioit nopeutta, mittaa saman työn kesto
erikseen. Tästä kokeesta ei ole mitattua muistihyötyä eikä nopeustulosta.

### Miten pitkästä kopioinnista pääsee eroon?

Jos aiempi keskustelu on käytettävissä ja sinulla on oikeus sen sisältöön,
kokeile rajattua pyyntöä.

> Etsi harjoitusprojektin keskustelu ”Ensimmäinen testi”. Kerro, mikä jäi
> kesken ja mistä kohdasta se käy ilmi. Tarkista kansio, haara ja versio.
> Älä muuta tiedostoja.

Vertaa vastausta alkuperäiseen keskusteluun. Jos jokin puuttuu, anna vain
tarvittava jaettavaksi sopiva ote. Jos keskustelua ei löydy, tee lyhyt
työmuistio. Merkitse tavoite, tarkistettu versio ja seuraava vaihe.
Kokeessa havaittiin haun käynnistyminen. Haun kattavuutta ei varmistettu.

### Lähteet

- [OpenAI · Codex Cloud ja tehtävien työtilat](https://help.openai.com/en/articles/20001545-using-codex-cloud)
- [OpenAI · Työkalujen saatavuus ja käyttöoikeudet](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt)
- [Microsoft · Tehtävienhallinnan käyttö](https://support.microsoft.com/en-us/accessibility/windows/use-a-screen-reader-to-navigate-windows-support-tools)
- [Microsoft · Käytettävissä olevan muistin määritelmä](https://learn.microsoft.com/windows/win32/api/psapi/ns-psapi-performance_information)

## YouTube-käsikirjoitus – noin 90 sekuntia

**Otsikko** — Sama keskustelu, eri kone? ChatGPT ja Codex käytännössä

**0–10 s · Aloitus.** Näytä kaksi esimerkkivalikkoa rinnakkain.

> Miksi terminaalin valinta on välillä harmaa? Tässä kokeessa sama
> kannettava näytti kahta eri työympäristöä.

**10–24 s · Selain.** Avaa harjoitusta varten tehty pilvitehtävä. Näytä
pelkkä ympäristön tyyppi.

> Pyysin tarkistamaan Windows-koneeni projektin. Sain vastauksen Linuxista.
> Tarkistin tehtävän ympäristön ja kansion. Komento olikin suoritettu pilvessä.

**24–38 s · Työpöytäsovellus.** Näytä sama tehtävä ja viimeisin työvaihe.

> Avasin saman tehtävän työpöytäsovelluksessa. Keskustelu jatkui pilvessä.
> Tarkista oikea tili, työtila ja pääsy tehtävään ennen kuin vaihdat näkymää.

**38–55 s · Paikallinen työ.** Käytä erillistä esittelykansiota. Näytä
Get-Location ja git rev-parse --show-toplevel yksi kerrallaan.

> Paikallista työtä varten avasin projektin omalta koneeltani. Tarkistin
> ensin kansion ja sitten Git-projektin juuren. Älä lisää oikeuksia vain
> saadaksesi valikon käyttöön.

**55–78 s · Muistivertailu.** Näytä Tehtävienhallinnan Käytettävissä-kenttä
ja kaksi tyhjää havaintoriviä. Merkitse esitys havainnekuvaksi.

> Voiko selaimen sulkea? Tallenna työ ensin. Jos ajo käyttää selainta,
> jätä se auki. Muussa tapauksessa kirjaa käytettävissä oleva muisti,
> sulje selain normaalisti ja vertaa samaa lukemaa samalla kuormalla.
> Yksi ero ei vielä kerro, nopeutuiko työ.

**78–90 s · Lopetus.** Näytä harjoitusmuistio, johon on kirjattu tavoite,
versio ja seuraava vaihe.

> Tarkista aina, mitä tehtävää jatkat ja missä se suoritetaan.
> Kun vaihdat työtilaa, tiivistä vain työn jatkamiseen tarvittavat tiedot.

## Toimituksen tarkistuslista

- Käytä uusia harjoituskuvia. Tarkista kuvaoikeudet, metatiedot, pikkukuva,
  tekstitys ja ääniraita. Rajaa tunnukset, hakemistopolut, osoiterivi,
  kirjanmerkit, muut keskustelut ja projektit pois ennen tallennusta.
- Varmista käyttöliittymän nimet ja saman pilvitehtävän jatkaminen
  käytettävissä olevilla laitteilla. Kirjaa todellinen Windows-mittaus
  erikseen ennen mitattua hyötyä koskevia väitteitä.
- Lue käsikirjoitus kellon kanssa ja tarkista esimerkit. Video, kuvitus ja
  julkaisu edellyttävät erillistä toimituspäätöstä.
