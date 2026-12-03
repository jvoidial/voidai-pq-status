# VOIDAI PQ Transport Status

Static, dependency-free status page for hybrid post-quantum TLS endpoints used by VOIDAI and related projects.

- Hosted free on GitHub Pages.
- No JavaScript frameworks, fonts, analytics, cookies, or external requests.
- The page cannot read the browser's negotiated TLS group; values come from server-side OpenSSL 3.5 probes.

## Local preview

```bash
python3 -m http.server 8080 --directory site
```

Open <http://localhost:8080>.

## Verify an endpoint

```bash
python3 scripts/check_tls_pq.py HOST
```

The check lives in [void-ai-apk](https://github.com/jvoidial/void-ai-apk/blob/main/scripts/check_tls_pq.py).

## Scope

This page records transport status and partial crypto-agility work. It does not claim application-level post-quantum cryptography.

License: GPL-2.0-or-later.
