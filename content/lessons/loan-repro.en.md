---
lang: en
id: loan-repro
slug: first-loan
title: "Trace an incomplete loan"
goal: "Distinguish a browser type error from a partial database write."
status: published
check:
  prompt: "Where can you distinguish strings from numbers?"
  answer: 2
  options:
    - ["In the number visible in the field","Both forms can look identical there."]
    - ["In the database table name","The table does not describe the message type."]
    - ["In the outgoing JSON request body","Quotes around a number distinguish the types."]
---

## Exercise

The centre lends tents and lamps as one set. Initially there are three tents, one lamp and no loans. A group requests two of each. If either item is short, nothing should be issued.

Download **loans.py** into an empty folder outside other Git projects. Read it and use an existing Git practice identity. Run the commands individually. The first Input contract failure is intentional. The last command prints the local address.

Open the address in Brave. In Developer Tools select Network and filter by api. Request two tents and two lamps. Compare the JSON types with the values in verify.

```powershell
git init -b main
git add loans.py
git commit -m "Capture an incomplete gear loan"
python loans.py --test
python loans.py
```

## Check your work

Record the HTTP status and stock counts. Why does the browser fail to reach the shortage check yet? Stop the service with Ctrl+C. Its in-memory database resets on shutdown. Use the new address on each run.

<details><summary>Compare with a model answer</summary><p>The form sends strings. The server returns 400 before checking inventory. The same request using numbers is structurally valid but exceeds stock. You will investigate that case next.</p></details>

[Reference · docs.python.org](https://docs.python.org/3/library/http.server.html)
