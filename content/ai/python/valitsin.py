"""Kipinän pajavalitsin / Workshop selector. Read README.md."""
import csv
from pathlib import Path


def lue():
    with Path(__file__).with_name("pajat.csv").open(encoding="utf-8-sig", newline="") as src:
        return list(csv.DictReader(src))


def valitse(rivit, minuutit, taso):
    # Keskeneräinen aloitusversio. Starter with missing filters and checks.
    tulos = []
    for rivi in rivit:
        vapaat = int(rivi["paikat"]) - int(rivi["varattu"])
        if int(rivi["taso"]) <= taso and int(rivi["kesto"]) < minuutit:
            tulos.append((rivi["id"], vapaat))
    return tulos


if __name__ == "__main__":
    print(valitse(lue(), 45, 1))
