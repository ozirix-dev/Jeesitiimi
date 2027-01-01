---
id: proxy
lang: en
title: Proxy
summary: A proxy server receives a request and can forward it. It may cache, filter or hide the origin server.
status: published
level: intermediate
topics:
  - internet
synonyms:
  - proxy
  - proxy server
  - forward proxy
related:
  - http
  - dns
  - cd
sources:
  - title: MDN – Proxy servers and tunneling
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling
  - title: Cloudflare – What is a reverse proxy?
    url: https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/
reviewedAt: 2027-01-01
---

## Short definition

A proxy server receives a request and forwards it to another server. The requester
does not necessarily talk to the destination directly.

## In plain language

A proxy is like a receptionist. They take the message and carry it forward. The
sender does not need to know who finally answers.

## In more detail

Two main types:

| Type | Who uses it | Purpose |
| --- | --- | --- |
| Forward proxy | The client | Filtering, caching, anonymity |
| Reverse proxy | The server | Load balancing, TLS, caching, protection |

Cloudflare typically acts as a reverse proxy: the user talks to Cloudflare, and
Cloudflare talks to the origin server. That enables TLS, caching and protection
without changing the origin.

A proxy can modify the request. Headers such as `X-Forwarded-For` report the
original client address. They must not be trusted blindly, because a client can
send the same header itself.

## A practical example

```bash
curl -sI https://jeesitiimi.com | grep -i "server\|cf-ray"
```

If you see Cloudflare identifiers, the response came through the proxy. That
explains why server logs may not show the user's real address.

## Common misconceptions

- **"A proxy is the same as a VPN."** A VPN encrypts traffic and moves it to
  another network. A proxy is an HTTP-level function.
- **"A proxy is always secure."** The proxy sees the traffic. Its trustworthiness
  is decisive.
- **"Headers can be trusted."** Only when the proxy itself sets them.

## Related concepts

The proxy connects to HTTP, DNS and continuous delivery.

## Sources

- MDN's proxy guide describes forward proxying and tunnelling.
- Cloudflare's article describes the role of a reverse proxy.
