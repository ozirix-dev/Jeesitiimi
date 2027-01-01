---
id: health-check
lang: en
title: Health check
summary: A health check is a recurring probe that reports whether a service is ready to receive traffic right now.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - health check
  - readiness probe
  - liveness probe
related:
  - container
  - http
  - exit-code
sources:
  - title: Docker – Healthcheck instruction
    url: https://docs.docker.com/reference/dockerfile/#healthcheck
  - title: Docker – What is a container?
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
reviewedAt: 2027-01-01
---

## Short definition

A health check is a recurring probe that reports whether a service is usable.
The probe returns a result a system can act on.

## In plain language

A health check is like a doorkeeper who regularly tries the handle. The building
existing is not enough: the door must open. If the handle fails, the doorkeeper
reports it even while the building still stands.

## In more detail

A container can be running and still be unable to serve. A web service may start
while its database connection is missing. That is why a separate check is needed
that tests actual behaviour.

Common approaches:

| Approach | What it tests |
| --- | --- |
| TCP connection to a port | Whether anything is listening |
| HTTP request to `/health` | Whether the application answers correctly |
| Command inside the container | Whether a dependency such as the database works |

A Dockerfile can define a check with the `HEALTHCHECK` instruction. An
orchestrator can use the result to decide about restarts, routing and
replacement.

One important distinction: running and ready are different states. A running
service may still be warming a cache and not yet answering correctly.

## A practical example

```bash
docker run --rm -d --name demo -p 8080:80 \
  --health-cmd "wget -q -O /dev/null http://127.0.0.1/ || exit 1" \
  --health-interval 10s \
  --health-retries 3 \
  nginx:alpine

docker inspect --format '{{.State.Health.Status}}' demo
```

The result starts as `starting` and later becomes `healthy` or `unhealthy`.

## Common misconceptions

- **"If the container runs, the service works."** A running container can be
  unable to serve.
- **"A health check fixes the problem."** It detects and reports. Repairing is a
  separate action.
- **"One check covers every situation."** The check must test the thing that has
  to work.

## Related concepts

The health check connects to the container, HTTP and the exit code.

## Sources

- The Dockerfile `HEALTHCHECK` reference defines the syntax.
- Docker's introduction describes the container lifecycle and state.
