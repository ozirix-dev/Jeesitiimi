---
id: dns
lang: fi
title: DNS
summary: Nimipalvelu kääntää verkkonimen IP-osoitteeksi ja kertoo, mihin palvelimeen selain ottaa yhteyden.
status: published
level: beginner
topics:
  - internet
synonyms:
  - nimipalvelu
  - nimijärjestelmä
  - domain name system
related:
  - ttl
  - cname
  - http
guides:
  - /articles/windows-11-verkkoyhteys
sources:
  - title: RFC 1034 – Domain names, concepts and facilities
    url: https://www.rfc-editor.org/rfc/rfc1034.html
  - title: MDN – DNS
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

DNS eli Domain Name System on hajautettu nimijärjestelmä, joka yhdistää
verkkonimen sitä koskeviin tietoihin. Tavallisin kysymys on: mihin
IP-osoitteeseen nimi `jeesitiimi.com` viittaa juuri nyt?

## Selkokielellä

Ihmiset muistavat nimiä, tietokoneet käyttävät numeroita. DNS on puhelinluettelo,
jota selain kysyy ennen kuin se voi ladata sivun. Jos luettelo antaa väärän
numeron, sivu ei avaudu, vaikka palvelin olisi kunnossa.

## Teknisemmin

Kysely kulkee yleensä kolmen tason kautta:

1. **Selain ja käyttöjärjestelmä.** Selain tarkistaa oman välimuistinsa.
   Käyttöjärjestelmä tarkistaa oman välimuistinsa ja `hosts`-tiedoston.
2. **Ratkaisija (resolver).** Yleensä operaattorin, reitittimen tai julkisen
   palvelun ratkaisija. Se tekee rekursiivisen kyselyn eteenpäin.
3. **Auktoriteettiset nimipalvelimet.** Alueen omistajan nimipalvelin antaa
   lopullisen vastauksen esimerkiksi A-, AAAA- tai CNAME-tietueesta.

Vastauksella on voimassaoloaika eli TTL. Välimuisti voi käyttää samaa vastausta
siihen asti, joten muutos ei aina näy heti.

## Käytännön esimerkki

Windowsissa kyselyn voi tarkistaa PowerShellissä:

```powershell
Resolve-DnsName jeesitiimi.com -Type A
```

Linuxissa ja macOS:ssä vastaava on `dig` tai `nslookup`. Vertaa tulosta siihen,
mitä selain näkee: jos nimi ratkeaa mutta sivu ei aukea, vika on todennäköisesti
muualla kuin DNS:ssä.

## Yleisimmät virhekäsitykset

- **"DNS on vain domainin omistajan asia."** Kysely kulkee käyttäjän laitteen,
  reitittimen ja operaattorin kautta. Välimuisti ja paikallinen asetus voivat
  aiheuttaa ongelman, joka ei näy muualla maailmassa.
- **"DNS-virhe tarkoittaa aina väärää tietuetta."** Usein kyse on katkenneesta
  verkkoyhteydestä, estosta tai vanhentuneesta välimuistista.
- **"Muutos näkyy heti."** Vanha TTL pitää vanhan vastauksen voimassa.

## Aiheeseen liittyvät käsitteet

DNS:n ymmärtäminen helpottuu, kun tuntee TTL:n, CNAME-tietueen ja HTTP:n roolin.
DNS kertoo osoitteen, HTTP kertoo mitä osoitteesta pyydetään.

## Lähteet

- RFC 1034 määrittelee nimijärjestelmän käsitteet ja rakenteen.
- MDN:n DNS-sivu antaa lyhyen yleiskatsauksen ja termit suomeksi opiskelevalle.
