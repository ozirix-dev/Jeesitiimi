---
id: digest
lang: en
title: Digest
summary: A digest is a value computed from a file's bytes that proves the content is exactly the same as the reference.
status: published
level: beginner
topics:
  - security-privacy
synonyms:
  - digest
  - hash
  - checksum
  - fingerprint
related:
  - image
  - exit-code
sources:
  - title: NIST – FIPS 180-4, Secure Hash Standard
    url: https://csrc.nist.gov/pubs/fips/180-4/upd1/final
  - title: Docker – Image digests
    url: https://docs.docker.com/dhi/core-concepts/digests/
reviewedAt: 2027-01-01
---

## Short definition

A digest is a fixed-length value computed from a file's bytes. If the content
changes, the digest changes too.

## In plain language

A digest is like a fingerprint. It does not reveal what the file says, but it
shows whether the file is the same as the one you compare it against. A single
changed byte is enough to change the fingerprint.

## In more detail

Common algorithms are SHA-256 and SHA-512. Both produce a fixed-length output
regardless of input size.

One important limit: a digest does not prove origin. If someone replaces both the
file and the digest, the comparison notices nothing. The digest must therefore
come from a trusted source, such as the same signed release.

A digest is also not encryption. The original content cannot be recovered from it.

## A practical example

On Windows PowerShell:

```powershell
Get-FileHash .\installer.exe -Algorithm SHA256
```

On Linux and macOS:

```bash
sha256sum installer.exe
```

Compare the result with the value the publisher announced. If the values differ,
the file is not the one the publisher intended.

For container images the digest identifies exact content. A tag can move to a new
image, but a digest cannot change.

## Common misconceptions

- **"A digest proves a file is safe."** It proves the content matches the
  reference. Safety is a different question.
- **"A digest is encryption."** It is a one-way hash function, not encryption.
- **"The filename is enough."** A name says nothing about content.

## Related concepts

The digest connects to the container image and to the exit code: a verification
tool reports its result through an exit code.

## Sources

- NIST FIPS 180-4 defines the SHA family of algorithms.
- Docker's digest documentation explains using image digests.
