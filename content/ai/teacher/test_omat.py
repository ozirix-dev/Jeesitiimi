import unittest
from valitsin import lue, valitse


class Omat(unittest.TestCase):
    def test_kestoraja(self):
        rivi = lue()[0]
        self.assertEqual(valitse([rivi], 44, 1), [])
        self.assertEqual(valitse([rivi], 45, 1), [("P01", 3)])

    def test_puuttuva_id(self):
        rivi = lue()[0].copy()
        del rivi["id"]
        with self.assertRaises(ValueError):
            valitse([rivi], 46, 1)

    def test_plusmerkki(self):
        rivi = lue()[0].copy()
        rivi["varattu"] = "+9"
        with self.assertRaises(ValueError):
            valitse([rivi], 46, 1)
