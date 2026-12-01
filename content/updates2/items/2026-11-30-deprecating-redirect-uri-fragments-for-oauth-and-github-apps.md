---
title: "github: Deprecating redirect URI fragments for OAuth and GitHub Apps"
date: 2026-11-30T23:04:03.000Z
slug: deprecating-redirect-uri-fragments-for-oauth-and-github-apps
update_categories: ["github"]
update_tags: ["GitHub", "OAuth", "GitHub Apps", "deprecation", "redirect URI", "security"]
update_bullets: ["Applies to OAuth authorization requests and GitHub Apps.", "Rejects redirect URIs that include a URL fragment (the part after #).", "Effective date: February 1, 2027.", "Action needed: update callback/redirect URLs to exclude fragments."]
timeframes: ["2026-11"]
link: "https://blog.github.com/changelog/2026-11-30-deprecating-redirect-uri-fragments-for-oauth-and-github-apps/"
source: "GitHub"
timeframeKey: "2026-11"
id: "21526D4FC0D703286FC131A2C6CF576E0EDC26A0DD7215C4E9FD4F8BE540C7DB"
contentHash: "8C29953547C22AC9C234BF632E89A03BC25558DFBC7E6FA56087B3C6D6E76838"
draft: false
type: "updates2"
llmSummary: "Starting February 1, 2027, GitHub will reject OAuth authorization requests that use redirect URIs containing a URL fragment. Apps that use a fragment in the callback URL should remove it before that date to avoid failed authorization requests."
---

Starting February 1, 2027, GitHub will reject OAuth authorization requests that use redirect URIs containing a URL fragment. Apps that use a fragment in the callback URL should remove it before that date to avoid failed authorization requests.

- **Source:** [GitHub](https://blog.github.com/changelog/2026-11-30-deprecating-redirect-uri-fragments-for-oauth-and-github-apps/)
