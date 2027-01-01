"""Check the downloadable AI exercises, including their intentional red baseline."""
import csv
import io
from pathlib import Path
from shutil import copyfile
import subprocess
import sys
import tempfile
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "public/assets/ai"
TEACHER = ROOT / "content/ai/teacher"


def suite(folder, total, failures=0):
    result = subprocess.run([sys.executable, "-B", "-m", "unittest", "-v"], cwd=folder,
                            capture_output=True, text=True, timeout=30)
    assert result.returncode == int(bool(failures)), result.stderr
    assert f"Ran {total} tests" in result.stderr, result.stderr
    assert result.stderr.strip().endswith(f"FAILED (failures={failures})" if failures else "OK"), result.stderr
    print(folder.name, total, "tests,", failures, "expected failures")


def table(archive, name):
    return list(csv.reader(io.StringIO(archive.read(name).decode("utf-8-sig"))))[1:]


def check(lang, root):
    print(lang)
    for kit, letter in [("everyday", "A"), ("codex", "B"), ("baseline", "")]:
        with ZipFile(ASSETS / f"{kit}-{lang}.zip") as z:
            assert z.testzip() is None
            assert not any(name.endswith(("test_suljetut.py", "test_ryhma.py", "test_omat.py")) for name in z.namelist())
            if letter:
                assert z.read("workshop.md").strip()
                assert len(table(z, "portfolio.csv")) == 24
                scores = table(z, f"Pisteytys-{letter}.csv")
                assert len(scores) == 20 and sum(int(row[2]) for row in scores) == 100
                assert z.read(f"muutos-{letter}.md").strip()
            if kit == "everyday":
                rows = table(z, "pajat.csv")
                assert len(table(z, "seats.csv")) == 6
                assert len(rows) == 6 and sum(int(row[6]) - int(row[7]) for row in rows) == 15
            z.extractall(root / kit)
    start, model = root / "codex/project", root / "baseline"
    for file in ("pajat.csv", "test_valitsin.py"):
        assert (start / file).read_bytes() == (model / file).read_bytes()
    assert (start / "pajat.csv").read_bytes() == (root / "everyday/pajat.csv").read_bytes()
    suite(start, 12, 9)
    suite(model, 12)
    copyfile(TEACHER / "test_omat.py", model / "test_omat.py")
    suite(model, 15)
    for file in ("test_ryhma.py", "test_suljetut.py", "valitsin.py"):
        copyfile(TEACHER / file, model / file)
    suite(model, 25)


if __name__ == "__main__":
    subprocess.run([sys.executable, str(ROOT / "scripts/ai-kits.py"), "--check"], check=True)
    with tempfile.TemporaryDirectory() as work:
        for language in ("fi", "en"):
            check(language, Path(work) / language)
        for file in ("valitsin.py", "test_valitsin.py", "pajat.csv"):
            assert (Path(work) / "fi/codex/project" / file).read_bytes() == (Path(work) / "en/codex/project" / file).read_bytes()
