---
lang: en
id: shift-repro
slug: two-tabs
title: "Reproduce a lost shift update"
goal: "Demonstrate why a second save can silently erase the first decision."
status: published
check:
  prompt: "Why open both tabs before writing?"
  answer: 1
  options:
    - ["Each tab needs a separate database.","The tabs share one service state."]
    - ["Both need to read the same version.","A’s save makes B’s view stale."]
    - ["The browser must clear its history.","History does not determine the version that was read."]
---

## Exercise

Two coordinators share the morning shift. Both open the same unassigned shift. A assigns Blue, then B tries to assign Green. B must see A’s decision before confirming a replacement.

Download **shifts.py** into an empty folder outside other Git projects. Read the file and use an existing practice identity. Run these commands individually. The initial Input contract failure is intentional. The last command starts the local practice service.

Open the printed address in two Brave tabs before either save. In Developer Tools open Network and filter by api. Save Blue in A and then Green in B without refreshing.

```powershell
git init -b main
git add shifts.py
git commit -m "Reproduce stale shift update"
python shifts.py --test
python shifts.py
```

## Check your work

Record the version sent, HTTP status and returned state for both POST requests. Refresh A. What happened to the original decision? Stop the server with Ctrl+C. Its in-memory database resets. Use the newly printed address after every restart.

<details><summary>Compare with a model answer</summary><p>Both tabs send version 0. The starter accepts both saves, replacing Blue with Green. B should receive a conflict instead. This local exercise has no user authentication.</p></details>

[Reference · docs.python.org](https://docs.python.org/3/library/http.server.html)
