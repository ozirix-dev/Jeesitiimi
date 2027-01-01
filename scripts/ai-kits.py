"""Rebuild or verify the exact set of offline course attachments. Python 3.11+."""
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile, ZipInfo
import argparse
import csv

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "content" / "ai"
DEST = ROOT / "public" / "assets" / "ai"


def archive(files):
    stream = BytesIO()
    with ZipFile(stream, "w") as out:
        for name, value in sorted(files.items()):
            # Stored entries, a fixed timestamp and LF keep checkouts reproducible.
            entry = ZipInfo(name)
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            out.writestr(entry, value.encode("utf-8"))
    return stream.getvalue()


def packages(lang):
    def local(name):
        return (DATA / lang / name).read_text(encoding="utf-8")

    code = {name: (DATA / "python" / name).read_text(encoding="utf-8")
            for name in ("pajat.csv", "test_valitsin.py", "valitsin.py")}
    for course, key, names in [
        ("everyday", "A", ["lahteet.md", "vastaukset.md", "arki.md", "claims.csv", "compare.csv"]),
        ("codex", "B", ["testit.csv", "ARVIO.md"]),
    ]:
        files = {f: local(f) for f in names + ["workshop.md", "tyotilanne.md", f"Pisteytys-{key}.csv", f"muutos-{key}.md"]}
        files["README.md"] = local(course + ".md")
        header = "Työpaja,a,b,Perustelu,Lähde tai koe,Korjaus" if lang == "fi" else "Workshop,a,b,Reason,Source or test,Revision"
        files["portfolio.csv"] = header + "\n" + "".join(
            f"{key}{lesson}.{task},,,,,\n" for lesson in range(1, 7) for task in range(1, 5))
        if key == "A":
            files["pajat.csv"] = code["pajat.csv"]
            columns = "Paja,Kesto,Taso,Paikat,Varattu,Vapaat,Yhdelle 45 min,Kolmelle 60 min,Perustelu" if lang == "fi" else "ID,Minutes,Level,Capacity,Booked,Free,Single 45 min,Group of three 60 min,Reason"
            files["seats.csv"] = columns + "\n" + "".join(
                f"{r[0]},{r[5]},{r[4]},{r[6]},{r[7]},,,,\n" for r in list(csv.reader(code["pajat.csv"].splitlines()))[1:])
        else:
            files.update({"project/" + name: text for name, text in code.items()})
            files["project/README.md"] = local("spec.md")
        yield course, archive(files)
    code["valitsin.py"] = (DATA / "baseline/valitsin.py").read_text(encoding="utf-8")
    yield "baseline", archive({**code, "README.md": local("baseline.md"), "contract.md": local("spec.md")})


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    for lang in ("fi", "en"):
        for package, data in packages(lang):
            path = DEST / f"{package}-{lang}.zip"
            if args.check:
                if path.read_bytes() != data:
                    raise SystemExit(f"Rebuild {path.name}")
            else:
                DEST.mkdir(parents=True, exist_ok=True)
                path.write_bytes(data)
            print(path.name, len(data))
