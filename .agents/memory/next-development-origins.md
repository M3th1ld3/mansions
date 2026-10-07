---
name: Next.js development origins
description: Preserve Replit preview live reload while retaining development-origin protection after framework upgrades.
---

Allow the configured Replit development hostname and the local screenshot hostname explicitly rather than using a bare wildcard.

**Why:** A framework security update stopped accepting bare wildcard origins; pages still rendered, but live reload and development resources were blocked in the proxied preview.

**How to apply:** After Next.js upgrades, check development-resource requests as well as page responses. Keep origin allowances limited to the actual development hosts.
