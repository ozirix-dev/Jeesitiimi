# Kuvitteelliset tilannekortit

## T1 • Missä työ tehdään?
Käyttäjä haluaa korjauksen omaan paikalliseen harjoituskansioon. Kahdessa näkymässä keskustelun otsikko on ”Pajavalitsin”. Agentti X raportoi Linux, /workspace/demo ja haara kokeilu. Y raportoisi Windows, C:/Harjoitus/Pajavalitsin ja haara oma. Vain Y:n juurikansio vastaa käyttäjän etukäteen tarkistamaa paikallista kansiota. Kummankaan muutoksille ei ole vielä lupaa. Tulosteet ovat simuloituja.

## T2 • Käytettävissä oleva aika
Vertaile 45 minuutin ja 60 minuutin hakua. Tilaajan sanoissa ”mahtuu aikaan” tarkoittaa myös täsmälleen rajan mittaista työpajaa. Kaikissa vertailuissa käytetään L4:n tilannekuvaa ilman L8:aa.

## T3 • Kaksi agentin ehdotusta
X ehdottaa muuttamaan ehtoa kesto < minuutit muotoon kesto <= minuutit. Samalla se muuttaisi testin odotusarvon ja poistaisi täyden pajan tapauksen.
Y ehdottaa ensin erillistä rajatestiä, sitten ehtomuutosta ja lopuksi alkuperäisen testijoukon ajamista. Toistaiseksi kummastakaan ei ole ajotulosta.

## T4 • Katselmointi ja luovutus
Kuvitteellinen tarkistus läpäistiin versiolla v7. Sen jälkeen v8 muutti järjestystä. Toinen henkilö on kommentoinut versiota v7 sanoilla ”näyttää hyvältä”. Version v8 hakemistossa näkyy lisäksi uusi tiedosto, jonka alkuperä ei ole tiedossa. Julkaisua ei ole pyydetty. Nämä tunnisteet koskevat paperitehtävää, eivät todellista Git-historiaa.

## T5 • Kaksi ajotapaa
Kuvitteellinen vertailu, sama aineisto. Tapa P käytti 2 000 syötteen ja 400 vastauksen yksikköä, 100 sekuntia ja sai viisi kuudesta vaatimuksesta oikein. Tapa Q käytti 800 ja 300 yksikköä, 80 sekuntia ja sai kuusi kuudesta oikein. Kuvitteellinen harjoitushinnasto on 2 pistettä tuhatta syöteyksikköä ja 8 pistettä tuhatta vastausyksikköä kohden. Pisteet eivät vastaa mitään oikeaa palveluhintaa.
