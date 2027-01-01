"""Kipinän pajavalitsin / Workshop selector. Reference solution."""
import re
import csv
from pathlib import Path


def lue():
    with Path(__file__).with_name("pajat.csv").open(encoding="utf-8-sig", newline="") as src:
        return list(csv.DictReader(src))


def _luku(rivi, nimi):
    arvo = rivi.get(nimi)
    if type(arvo) is not str or re.fullmatch(r"[0-9]{1,6}", arvo) is None:
        raise ValueError("Virheellinen numerokenttä")
    return int(arvo)


def _tarkista(rivit, minuutit, taso):
    if (type(minuutit) is not int or minuutit <= 0 or
            type(taso) is not int or taso not in (1, 2) or type(rivit) is not list):
        raise ValueError("Virheelliset hakuehdot")
    nahdyt = set()
    tiedot = []
    for rivi in rivit:
        if type(rivi) is not dict:
            raise ValueError("Virheellinen rivi")
        koodi = rivi.get("id")
        if (type(koodi) is not str or re.fullmatch(r"P[0-9]{2}", koodi) is None
                or koodi in nahdyt):
            raise ValueError("Virheellinen tai toistuva tunniste")
        nahdyt.add(koodi)
        vaade = _luku(rivi, "taso")
        kesto = _luku(rivi, "kesto")
        paikat = _luku(rivi, "paikat")
        varattu = _luku(rivi, "varattu")
        if vaade not in (1, 2) or kesto < 1 or varattu > paikat:
            raise ValueError("Arvo sallittujen rajojen ulkopuolella")
        tiedot.append((kesto, koodi, vaade, paikat - varattu))
    return sorted(tiedot), nahdyt


def valitse(rivit, minuutit, taso, ryhma=1, suljetut=None):
    if type(ryhma) is not int or ryhma <= 0:
        raise ValueError("Virheellinen ryhmäkoko")
    tiedot, nahdyt = _tarkista(rivit, minuutit, taso)
    if suljetut is None:
        suljetut = set()
    if type(suljetut) is not set or not suljetut.issubset(nahdyt):
        raise ValueError("Virheellinen sulkulista")
    return [(koodi, vapaat) for kesto, koodi, vaade, vapaat in tiedot
            if kesto <= minuutit and vaade <= taso and vapaat >= ryhma
            and koodi not in suljetut]


if __name__ == "__main__":
    print(valitse(lue(), 45, 1))
