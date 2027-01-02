---
id: health-check
lang: en
title: Health check
summary: A health check tests how a service is working. What the result means depends on the probe.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - health check
  - service health check
  - health probe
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

A health check is like a doorkeeper who regularly tries the handle. A building can
still be standing even when the door won’t open. If the handle fails, the doorkeeper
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

Kubernetes distinguishes three types of probe.

- **Startup** checks whether the application has finished starting.
- **Liveness** checks whether it is still working or needs a restart.
- **Readiness** checks whether it can accept traffic. It may still be warming its cache.

## A practical example

```bash
docker run --rm -d --name demo \
  --health-cmd "wget -q -O /dev/null http://127.0.0.1/ || exit 1" \
  --health-interval 10s \
  --health-retries 3 \
  nginx:alpine

docker inspect --format '{{.State.Health.Status}}' demo
```

The probe runs inside the container. If the result is `starting`, wait a moment
and repeat `docker inspect` until it reports `healthy` or `unhealthy`. When you
finish, stop the container. The `--rm` flag removes it automatically.

```bash
docker stop demo
```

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
