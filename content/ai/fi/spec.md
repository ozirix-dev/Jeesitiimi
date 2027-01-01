# Kipinän pajavalitsin

Kopioi tämän kansion sisältö uuteen tyhjään harjoituskansioon. Tarkista lähdetiedostot ennen ajoa. Käytä Pythonia 3.11 tai uudempaa. Ei verkkoyhteyksiä, lisäpaketteja, oikeita asiakastietoja eikä kirjoituksia CSV-tiedostoon. Käytä kaikissa B-osan kokeissa project-kansion alkuperäistä pajat.csv-tiedostoa. A-lopputyön muutoskortti ei kuulu tähän harjoitukseen.

## Perusvaatimus

valitse(rivit, minuutit, taso) saa listan CSV-tiedoston tavoin luettuja sanakirjoja. Palauta lista pareista (id, vapaat) nousevasti keston ja sitten tunnisteen mukaan. Vapaat on kokonaisluku paikat miinus varattu. Kesto saa olla enintään minuutit ja pajan taso enintään käyttäjän taso. Mukaan vain pajat, joissa on vähintään yksi vapaa paikka. Tyhjä lista on kelvollinen. Älä muuta syötettä.

minuutit on positiivinen int ja taso on int 1 tai 2. Totuusarvoja ei hyväksytä. rivit on list ja jokainen alkio dict. Tarkista jokainen rivi ennen tuloksen palauttamista, myös ne, jotka eivät mahtuisi hakuun. Virheestä ValueError, ei osittaista tulosta eikä raakaa riviä virheviestiin.

id on yksilöllinen P ja kaksi ASCII-numeroa. taso, kesto, paikat ja varattu ovat 1–6 ASCII-numeron merkkijonoja. Etunollat sallitaan. Taulukon taso on 1 tai 2, kesto vähintään 1, paikat vähintään 0 ja varattu välillä 0…paikat. Muut sarakkeet ovat valitsimen kannalta lisätietoa. Ohjelma ei tee varauksia, aikatauluta eikä tarkista salien päällekkäisyyttä. Se ehdottaa yksittäisiä pajoja.

## Toista

Aja omassa harjoituskansiossa ensin python -B -m unittest -v ja sitten python -B valitsin.py erillisinä kokeina. Jos Pythonin komento on python3 tai py -3, käytä sitä. Ensimmäisen ajon virheet ovat tarkoituksellisia. Tarkista myös kokeiden määrä. Lähtöversiossa kokeita on 12. Onnistuneessa ajossa kaikki odotetut kokeet löytyvät, testiyhteenveto on OK ja paluukoodi 0. Esimerkkiajon odotus on [('P01', 3), ('P06', 3)].

## B-lopputyö

Lisää valinnainen neljäs parametri ryhma=1. Hyväksy vain positiivinen int, ei bool. Näytä vain pajat, joiden vapaat paikat riittävät koko ryhmälle. Tulokseen jää vapaa kapasiteetti ennen kuvitteellista varausta. Säilytä kolmen parametrin kutsu. Laadi ainakin kuusi uutta rajatapaustestiä omaan tiedostoon test_ryhma.py. Kun ne toimivat, avaa erillinen muutos-B.md.
