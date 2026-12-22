---
lang: en
id: container-user
slug: user
title: "Change the Linux user"
goal: "Limit process privileges while preserving the space needed for writes."
status: published
check:
  prompt: "Where does the application write its home page?"
  answer: 0
  options:
    - ["To /tmp/site/index.html.","It first changes its working directory to /tmp/site."]
    - ["To the project folder on the host.","The project folder is not mounted in the container."]
    - ["Directly to the image root.","The code writes relative paths after changing directory."]
---

## Exercise

Find the first TODO. Set both the user and group to 65534 using `"65534:65534"`. Keep the read-only root filesystem and writable tmpfs. Trace the Python code from directory creation to both file writes. What would fail if you removed tmpfs?

Inspect the change in the JSON output before starting the service.

```powershell
docker compose -p jtstation7 -f service.yaml config --format json
```

## Check your work

Explain what user and read_only control separately. Name a location where the process can create files.

<details><summary>Compare with a model answer</summary><p>The user ID is no longer 0. The root filesystem is read-only. Temporary storage under /tmp allows the program to create pages, but will not preserve them across stops.</p></details>

[Reference · docs.docker.com](https://docs.docker.com/reference/compose-file/services/)
