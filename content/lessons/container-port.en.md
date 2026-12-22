---
lang: en
id: container-port
slug: ports
title: "Trace the port mapping"
goal: "Distinguish the address used by the browser from the port inside the container."
status: published
check:
  prompt: "Why does target port 8000 fail here?"
  answer: 2
  options:
    - ["Both ports must be identical.","Host and container ports may differ."]
    - ["The local binding blocks a browser on the same host.","A browser on that host can use the local address."]
    - ["The service listens on 8080.","The destination must match the application listener."]
---

## Exercise

Draw the route from the browser to the Python HTTPServer call. Read the ports entry from left to right. Label the host address, host port and target port. Compare the last number with the listening port.

Correct only the target port. Keep the local binding. Inspect published and target in the config output again.

## Check your work

Write down the browser URL. Predict whether an internal check could pass even with the original mapping.

<details><summary>Compare with a model answer</summary><p>Use 127.0.0.1:18080:8080. The browser opens http://127.0.0.1:18080/. A check from inside the container bypasses host port mapping.</p></details>

[Reference · docs.docker.com](https://docs.docker.com/reference/compose-file/services/)
