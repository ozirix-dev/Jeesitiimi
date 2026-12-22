---
lang: en
id: container-demo
slug: assessment
title: "Demonstrate the service and stop it"
goal: "Hand over a repeatable check and a controlled shutdown to a colleague."
status: published
check:
  prompt: "Which value changes for the new trial?"
  answer: 2
  options:
    - ["The user ID in the container.","The port does not affect process identity."]
    - ["The path used by the probe.","The readiness file stays in the same location."]
    - ["The URL used on the host.","The browser now connects to port 18081."]
---

## Independent assessment

In your own copy, change the host port to 18081 after checking it is free. Keep the container port and start the updated lab with the same project name. Recheck health, home page content and user. Record the results, image name and date.

Stop only your own lab using the commands below. If you did not run the service, limit your assessment to configuration review. Compare your work with the downloadable model, which uses the original host port.

```powershell
docker compose -p jtstation7 -f service.yaml stop
docker compose -p jtstation7 -f service.yaml ps -a
```

## Check your work

Show both URLs and check the status and exit code after shutdown. Expect `Exited (0)`. If the code is 137, inspect the logs and check whether the program handled the stop request before the timeout. The code alone cannot establish the cause. Explain why this practice server should stay off the public internet.

<details><summary>Compare with a model answer</summary><p>Only the host port changes from 18080 to 18081, so update the external test. The internal check still uses 8080. The server handles SIGTERM, closes the listening socket and exits with code 0. This simple Python server is for local practice only.</p></details>

[Reference · docs.docker.com](https://docs.docker.com/reference/cli/docker/container/stop/)
