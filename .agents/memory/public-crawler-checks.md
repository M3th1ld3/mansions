---
name: Public crawler checks
description: Distinguish the actual deployed site from Replit's private-app sign-in response when debugging sharing or analytics.
---

Verify deployment visibility and inspect unauthenticated response content before diagnosing missing production metadata or analytics configuration.

**Why:** A private deployment can return HTTP 200 with Replit's sign-in page. That page lacks the app's images and analytics settings, which previously led to a mistaken diagnosis that variable prefixes caused missing PostHog configuration.

**How to apply:** Check current deployment information, then request the published URL without credentials using the crawler user agent. Confirm it contains the app itself, not the private-app description. Do not infer missing build variables solely from a gated response. Leave privacy changes to the user.
