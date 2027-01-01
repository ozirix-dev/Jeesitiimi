from copy import deepcopy
import unittest
from valitsin import lue, valitse


class Sulut(unittest.TestCase):
    def setUp(self):
        self.r = lue()

    def test_oletus_ja_tyhja(self):
        for s in [None, set()]:
            self.assertEqual(valitse(self.r, 45, 1, suljetut=s), [("P01", 3), ("P06", 3)])

    def test_sulku_ja_ryhma(self):
        s = {"P06", "P04"}
        ennen = deepcopy(self.r)
        self.assertEqual(valitse(self.r, 60, 1, 3, suljetut=s), [("P01", 3), ("P03", 4)])
        self.assertEqual(s, {"P06", "P04"})
        self.assertEqual(self.r, ennen)

    def test_vaarat_sulut(self):
        for s in [[], ["P01"], {}, "P01", {"P01", "P99"}, {1}]:
            with self.subTest(s=s), self.assertRaises(ValueError):
                valitse(self.r, 60, 1, 3, suljetut=s)

    def test_suljettu_virherivi(self):
        self.r[4]["varattu"] = "9"
        with self.assertRaises(ValueError):
            valitse(self.r, 45, 1, suljetut={"P05"})
