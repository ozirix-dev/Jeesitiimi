# Jeesitiimi Brand Typography

Tämä on Jeesitiimin projektikohtainen typografiaohje. Laajempi yleinen
taustakooste fonttien käytöstä verkkosivuilla pidetään master-tasolla:
`D:\Projects\Ossi\research\web-design\fonttien_kaytto_verkkosivuilla_tutkimuskooste.md`.

Jeesitiimin typografia pidetään luettavana, kevyenä ja käyttöliittymään sopivana.
Sivusto ei tarvitse ensimmäisessä vaiheessa ladattavia brändifontteja, koska
ohjeiden lukeminen, nopea lataus ja hyvä fallback-käytös ovat tärkeämpiä kuin
koristeellinen fontti-ilme.

| Rooli | Fonttipino | Käyttö |
| --- | --- | --- |
| Otsikot | `Georgia`, `"Times New Roman"`, serif | Pääotsikot ja suuret nostot |
| Leipäteksti | `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, sans-serif | Navigaatio, ingressit, kortit, artikkelit ja lomakemaiset pinnat |
| Koodi | `"SFMono-Regular"`, `Consolas`, `"Liberation Mono"`, `Menlo`, monospace | Komennot, koodilohkot ja tekniset arvot |

## Käyttöraja

Typografian tehtävä on tukea ohjeiden ymmärrettävyyttä. Fonttivalinnat eivät saa
tehdä sivusta raskaampaa, hitaampaa tai hankalammin luettavaa.

Ensimmäisen version peruslinja:

1. käytä järjestelmäfontteja aina kun ne riittävät
2. pidä otsikot tunnistettavina mutta älä ylikorosta niitä
3. pidä leipätekstin riviväli ja kappaleväli rauhallisena mutta tiiviinä
4. testaa artikkelisivu mobiilissa ennen fonttimuutoksia
5. lisää ladattava fontti vain, jos se ratkaisee todellisen brändi- tai
   luettavuusongelman

Jos myöhemmin otetaan käyttöön ladattava fontti, tarkista ennen toteutusta:

- lisenssi ja web-käyttöoikeus
- ääkkösten ja suomen kielen tuki
- fontin painot ja kursiivit
- latauskoko ja `font-display`-käytös
- fallbackien mittaero, jotta layout ei hypähdä latauksen jälkeen
