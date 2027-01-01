"""Do not edit these base tests. Kirjoita uudet testit omaan tiedostoon."""
from copy import deepcopy
import unittest
from valitsin import lue, valitse


class Perus(unittest.TestCase):
    def setUp(self):
        self.rows = lue()

    def test_01_tyhjalla_ei_ehdotuksia(self):
        self.assertEqual(valitse([], 60, 2), [])

    def test_02_tasan_rajalla(self):
        self.assertEqual(valitse([self.rows[0]], 45, 1), [("P01", 3)])

    def test_03_taynna(self):
        self.assertEqual(valitse([self.rows[1]], 60, 2), [])

    def test_04_taitotaso(self):
        self.assertEqual(valitse([self.rows[3]], 60, 1), [])

    def test_05_tavallinen_haku(self):
        self.assertEqual(valitse(self.rows, 45, 1), [("P01", 3), ("P06", 3)])

    def test_06_jarjestys(self):
        self.assertEqual(valitse(self.rows[::-1], 120, 2),
                         [("P01", 3), ("P04", 1), ("P06", 3), ("P03", 4), ("P05", 4)])

    def test_07_syote_sailyy(self):
        before = deepcopy(self.rows)
        valitse(self.rows, 120, 2)
        self.assertEqual(self.rows, before)

    def test_08_duplikaatti(self):
        with self.assertRaises(ValueError):
            valitse(self.rows + [self.rows[0]], 30, 1)

    def test_09_ylivaraus_suodatetussa(self):
        self.rows[4]["varattu"] = "9"
        with self.assertRaises(ValueError):
            valitse(self.rows, 45, 1)

    def test_10_hakuparametrit(self):
        for minutes, level in [(0, 1), (45, True), (True, 2), (45, 3)]:
            with self.assertRaises(ValueError):
                valitse([], minutes, level)

    def test_11_tunniste(self):
        self.rows[0]["id"] = "p!1"
        with self.assertRaises(ValueError):
            valitse(self.rows, 45, 1)

    def test_12_tietotyypit(self):
        for field, value in [("paikat", " 12"), ("kesto", "0"), ("taso", "3"),
                             ("varattu", "-1"), ("paikat", "1000000")]:
            with self.assertRaises(ValueError):
                valitse([{**self.rows[0], field: value}], 45, 1)


if __name__ == "__main__":
    unittest.main()
