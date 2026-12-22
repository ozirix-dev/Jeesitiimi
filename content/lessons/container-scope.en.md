---
lang: en
id: container-scope
slug: scope
title: "Set up an isolated lab"
goal: "Identify what Compose would run before starting a service."
status: published
check:
  prompt: "What does a successful config check show?"
  answer: 1
  options:
    - ["The website is already reachable.","This command does not start the service."]
    - ["Compose can interpret the file.","You can inspect the resolved settings before starting anything."]
    - ["The host port is definitely free.","Another program could already be listening on that port."]
---

## Exercise

Download the starter into an empty folder and read it. Use a dedicated local Linux container environment. Keep the same working folder and filename service.yaml for every command. The first command shows the active Docker context. Check where it points in your settings. Stop if the target is remote or unfamiliar. Verify that the project name `jtstation7` is unused and TCP port 18080 is free.

Identify the image and the location of the generated files. For a configuration review alone, run just the last command.

```powershell
docker context show
docker compose ls -a
Get-NetTCPConnection -State Listen | Where-Object LocalPort -eq 18080
docker compose -p jtstation7 -f service.yaml config
```

## Check your work

Find the web service, its host address and the writable directory in the output. Leave the starter stopped. It runs as root.

<details><summary>Compare with a model answer</summary><p>The image is python:3.13-alpine. The site is temporary and lives under /tmp/site. The port is bound to 127.0.0.1. Config alone cannot prove the service works.</p></details>

[Reference · docs.docker.com](https://docs.docker.com/reference/cli/docker/compose/config/)
