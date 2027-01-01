from copy import deepcopy
import unittest
from valitsin import lue, valitse


class Ryhma(unittest.TestCase):
    def setUp(self):
        self.r = lue()

    def test_oletus(self):
        self.assertEqual(valitse(self.r, 45, 1, 1), valitse(self.r, 45, 1))

    def test_tasan(self):
        self.assertEqual(valitse(self.r, 45, 1, ryhma=3), [("P01", 3), ("P06", 3)])

    def test_vajaa(self):
        self.assertEqual(valitse(self.r, 45, 1, 4), [])

    def test_vapaat_ennen_varausta(self):
        self.assertEqual(valitse(self.r, 60, 1, 2), [("P01", 3), ("P06", 3), ("P03", 4)])

    def test_virheelliset(self):
        for koko in [0, -1, True, 2.0, "2", None]:
            with self.subTest(koko=koko), self.assertRaises(ValueError):
                valitse([], 60, 1, koko)

    def test_syote(self):
        ennen = deepcopy(self.r)
        valitse(self.r, 90, 2, 4)
        self.assertEqual(self.r, ennen)
