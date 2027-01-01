# Kipinä workshop selector

Copy only the project folder into a fresh practice directory. Read all four files before running them. Use Python 3.11 or later with the standard library only. Use the original dataset throughout. No networking, real data or edits to pajat.csv.

## Base contract

valitse(rivit, minuutit, taso) takes a list of dictionaries read from the CSV. Return a list of (id, free seats) tuples sorted by duration, then ID, both ascending. Free seats are the integer capacity minus bookings. Include workshops of at most the time and level limits with at least one free seat. An empty list is valid. Do not mutate input. Do not make bookings or check clashes between workshops.

minuutit must be a positive int and taso an int of 1 or 2. Reject booleans. rivit is a list of dict objects. Validate every row including ones a filter would exclude. On invalid input raise ValueError with no partial result or raw record in the message.

id must be unique, P followed by two ASCII digits. taso, kesto, paikat and varattu are strings of one to six ASCII digits. Leading zeros are allowed. Row level must be 1 or 2, duration at least 1, capacity at least 0 and bookings between zero and capacity inclusive. Other fields are descriptive.

## Vocabulary

lue = read, valitse = select, rivit = rows, rivi = row, minuutit = minutes, taso = level, vapaat = available seats, tulos = result, ryhma = group size. The CSV columns otsikko, alku, sali, taso, kesto, paikat, varattu mean title, start, room, level, duration, capacity and bookings. Use row IDs as the stable identifiers. Level 1 suits a beginner. Finnish names in the Python files are kept identical across both editions.

## Run

Run python -B -m unittest -v, then python -B valitsin.py separately. Substitute python3 or py -3 as appropriate. The starter fails intentionally. The starter has 12 tests. Require the expected number of tests, OK and exit code 0 for a passing run. The example should return [('P01', 3), ('P06', 3)].

## Group extension

Add optional fourth argument ryhma=1. Accept a positive int only, rejecting bool. Reject invalid values with ValueError even when input is empty. Include a workshop only when the entire group fits. Report available places before any hypothetical booking. Keep the three-argument call working. Write at least six new test methods in test_ryhma.py. After they pass, save your version and open muutos-B.md outside this folder.
