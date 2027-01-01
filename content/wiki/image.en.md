---
id: image
lang: en
title: Container image
summary: A container image is an immutable package holding the files, runtime and start command a container needs.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - image
  - docker image
  - container image
related:
  - container
  - digest
sources:
  - title: Docker – What is a container?
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
  - title: Docker – Dockerfile reference
    url: https://docs.docker.com/reference/dockerfile/
reviewedAt: 2027-01-01
---

## Short definition

A container image is an immutable package a container starts from. It holds the
files, the runtime, the dependencies and the command that starts the application.

## In plain language

The image is like a frozen meal and the container is the reheating. The image
stays the same no matter how many containers start from it. Each container gets
its own writable layer, but the image itself does not change.

## In more detail

An image has two important properties:

- **Immutability.** Once built, an image never changes. Ten containers from the
  same image start from exactly the same files. A change means building a new
  image.
- **Layers.** Each layer is a set of file changes. Shared layers are reused
  across images and containers, so starting a second container from the same
  image is cheap.

When a container starts, it uses the image layers as they are and adds one thin
writable layer on top. What the application writes goes into that layer, never
into the image.

An image can be identified by its digest. A tag can later be moved to another
image, but a digest always means exactly the same bytes.

## A practical example

```bash
docker pull node:22-slim
docker image inspect node:22-slim --format '{{index .RepoDigests 0}}'
```

The first command pulls the image from a registry. The second prints the digest
that proves later use refers to the same bytes.

## Common misconceptions

- **"A tag identifies an image permanently."** A tag is a pointer that can move.
  A digest identifies the content.
- **"Container changes are saved into the image."** They go into the container's
  writable layer, which disappears with the container.
- **"Every container duplicates the image size."** Layers are shared, so a second
  container does not copy the image again.

## Related concepts

The image connects to the container and to the digest. The digest states which
bytes the image really contains.

## Sources

- Docker's introduction describes the relationship between an image and a
  container.
- The Dockerfile reference describes how an image is built in layers.
