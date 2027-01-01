---
id: container
lang: en
title: Container
summary: A container is an isolated process that sees only its own filesystem, processes and network and starts from an image.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - container
  - docker container
  - isolated process
related:
  - image
  - port-mapping
  - health-check
sources:
  - title: Docker – What is a container?
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
  - title: Docker – Networking overview
    url: https://docs.docker.com/engine/network/
reviewedAt: 2027-01-01
---

## Short definition

A container is an ordinary process isolated from the rest of the system. It sees
its own filesystem, its own processes and its own network, and it starts from a
prepared image.

## In plain language

A container is like a moving box that holds an application and every library it
needs. The box opens on any machine that has Docker, and the contents behave the
same way. The host does not need the versions the application depends on.

## In more detail

A container does not boot its own operating system. It shares the host kernel and
uses kernel features for isolation. That is why a container starts in about a
second while a virtual machine takes tens of seconds.

A container gets:

- **Its own filesystem.** It cannot see host files unless they are explicitly
  mounted.
- **Its own view of the system.** Its own process list, its own network
  interfaces and its own hostname.
- **Limits you can set.** Memory and CPU use can be capped.

A container writes changes into a thin writable layer. Removing the container
removes what it wrote. That is why persistent data lives outside the container.

Isolation is weaker than on a virtual machine: containers sharing a kernel are
separated by that kernel, while virtual machines are separated at the hardware
boundary.

## A practical example

```bash
docker run --rm -p 8080:80 nginx:alpine
```

This starts a temporary container and maps host port 8080 to container port 80.
A browser at `http://localhost:8080` sees the container's content. `--rm`
removes the container when it stops.

## Common misconceptions

- **"A container is a lightweight virtual machine."** It does not boot an
  operating system. It is an isolated process sharing the host kernel.
- **"There is always Linux inside a container."** Windows containers differ, and
  on macOS Linux containers run inside a small virtual machine managed by Docker
  Desktop.
- **"Removing a container only stops a process."** It also deletes whatever the
  container wrote.

## Related concepts

Understanding containers requires the concepts of image, port mapping and health
check.

## Sources

- Docker's introduction describes the difference between a container, an image
  and a registry.
- Docker's networking documentation explains how containers see the network.
