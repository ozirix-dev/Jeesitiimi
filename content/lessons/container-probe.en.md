---
lang: en
id: container-probe
slug: health
title: "Probe the response body"
goal: "Fix a health check and distinguish a running process from a ready service."
status: published
check:
  prompt: "The endpoint returns 200 with the text OK. What does the corrected probe do?"
  answer: 1
  options:
    - ["Accepts the response.","The condition checks the response body too."]
    - ["Reports failure.","The case differs from the agreed byte sequence."]
    - ["Changes the port automatically.","A probe does not alter network settings."]
---

## Exercise

Compare the text written to ready.txt with the bytes expected by the probe. Change the comparison to match the response exactly. Keep the timeout.

Review all three edits. Start the service only in your own lab if you are allowed to download the image. The first run may fetch it over the network. If startup fails, investigate with the logs in the next lesson.

```powershell
docker compose -p jtstation7 -f service.yaml up -d --wait
docker compose -p jtstation7 -f service.yaml ps -a
```

## Check your work

Look for healthy. Record the observed state or mark startup as untested if you only reviewed the file.

<details><summary>Compare with a model answer</summary><p>The service writes two lowercase letters. Comparing the bytes with b"ok" then gives exit code 0. Starting the process alone does not meet the condition.</p></details>

[Reference · docs.docker.com](https://docs.docker.com/reference/cli/docker/compose/up/)
