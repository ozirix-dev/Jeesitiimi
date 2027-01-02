---
id: port-mapping
lang: en
title: Port mapping
summary: Port mapping connects a host port to a port inside a container so the service is reachable from outside the container.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - port mapping
  - port forwarding
  - published port
related:
  - container
  - http
  - health-check
sources:
  - title: Docker – Port publishing and mapping
    url: https://docs.docker.com/engine/network/packet-filtering-firewalls/
  - title: Docker – Networking overview
    url: https://docs.docker.com/engine/network/
reviewedAt: 2027-01-01
---

## Short definition

Port mapping states that traffic arriving on a host port is forwarded to a port
inside a container. On Docker’s default bridge network, publishing a port can expose the service
to other machines. Bind the exercise to `127.0.0.1`.

## In plain language

A container is like a separate room with its own door sign. Port mapping builds a
corridor from the building entrance to that room. Without the corridor nobody
reaches the room, however well it is arranged.

## In more detail

The form is `host:container`. For example `-p 8080:80` means: listen on host port
8080 and forward traffic to container port 80.

Three common forms:

| Form | Meaning |
| --- | --- |
| `-p 8080:80` | Publishes the port on all network interfaces by default |
| `-p 127.0.0.1:8080:80` | Local traffic only, not the network |
| `-p 80` | Docker picks a random host port |

Port mapping is not a firewall. Mapping forwards traffic, but firewall rules can
still block it. Inside the container the service must listen on the right
interface: `127.0.0.1` inside the container means the container itself, not the
host.

## A practical example

```bash
docker run --rm -d --name demo -p 127.0.0.1:8080:80 nginx:alpine
curl -I http://127.0.0.1:8080
docker stop demo
```

If `curl` answers, the mapping works. If the connection is refused, check in
order: is the service listening on the right port, is the mapping the right way
round, and is a firewall blocking the traffic.

## Common misconceptions

- **"Port mapping and a firewall are the same thing."** Mapping forwards,
  a firewall filters. Both can block a connection.
- **"Inside the container `localhost` means the host."** It means the container
  itself.
- **"Ports can be changed freely at runtime."** Port mapping is defined when the
  container starts.

## Related concepts

Port mapping connects to the container, HTTP and the health check.

## Sources

- Docker's networking documentation describes publishing and forwarding ports.
- Docker's packet filtering documentation explains how firewall rules affect
  published ports.
