## Weekly CSA digest: 21 to 27 December 2026

Reporting period: 2026-12-21 00:00 to 2026-12-28 00:00 (Europe/Paris).

## Ranking

Criteria order: enterprise impact (25%), CSA relevance (20%), security and governance (20%), cost (15%), productivity (10%), novelty (10%). Each is scored 0 to 5.

| Rank | Announcement | Date | Scores | Total |
| --- | --- | --- | --- | --- |
| 1 | Claude Opus 5.6 and Sonnet 5.6 in GitHub Copilot | 21 Dec | 5/5/5/4/4/4 | 93 |
| 2 | Secret scanning detectors and push protection defaults | 22 to 26 Dec | 4/4/5/2/3/4 | 76 |
| 3 | GPT-Ada private preview in Foundry and Copilot | 21 Dec | 3/4/3/2/3/4 | 63 |
| 4 | Public monitoring alerts for generic patterns | 22 Dec | 3/3/5/1/2/4 | 62 |
| 5 | Code scanning webhook for SARIF uploads | 21 Dec | 3/3/3/1/4/5 | 60 |
| 6 | Git 2.98 and the path to Git 3.0 | 21 Dec | 3/3/2/1/4/4 | 54 |
| 7 | Copilot for JetBrains update | 24 Dec | 2/3/3/1/4/3 | 51 |
| 8 | Vector data type in mssql-python and tedious | 21 Dec | 2/3/1/1/4/4 | 45 |

Excluded as minor: email notification fixes and the issue timeline preview. GitHub's analytics agent and Copilot skills blog posts are practice articles rather than announcements.

## 1. Claude Opus 5.6 and Sonnet 5.6 (93)

[Announcement](https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/).

- **Status:** generally available, with gradual rollout.
- **Licensing:** Opus 5.6 for Pro+, Max, Business and Enterprise. Sonnet 5.6 also for Pro.
- **Data handling:** without zero data retention (ZDR), Anthropic retains Opus 5.6 prompts and outputs to operate safety classifiers. The data is not used to train Anthropic's models. ZDR is available to eligible enterprises.
- **Defaults:** without ZDR, Opus 5.6 is off. With ZDR, it follows the enterprise default. Sonnet 5.6 follows default model enablement.
- **Why these scores:** it changes data handling and defaults (impact, relevance, security 5), is billed at provider list pricing (cost 4), targets coding work (productivity 4) and is not yet covered on the blog (novelty 4).
- **Recommendation:** review the global default model setting, decide explicitly on both models and record the retention decision.

## 2. Secret scanning expansion (76)

- [22 December](https://blog.github.com/changelog/2026-12-22-secret-scanning-adds-a-detector-for-confluent/): Confluent Cloud API secrets detected and blocked by default.
- [23 December](https://blog.github.com/changelog/2026-12-23-secret-scanning-adds-crowdstrike-and-godaddy-detectors/): CrowdStrike and GoDaddy detectors. Some Cloudflare, Docker, GitLab and other providers' secret types join push protection by default.
- [26 December](https://blog.github.com/changelog/2026-12-26-secret-scanning-adds-anthropic-and-baseten-detectors/): Anthropic, Baseten, LogicMonitor and Stone detectors. Anthropic OAuth secrets are blocked by default.
- **Availability:** free for public repositories; organisation-owned private and internal repositories need GitHub Secret Protection.
- **Why these scores:** broad preventive control (security 5, impact and relevance 4), limited cost effect (2), some developer friction and benefit (3), incremental but uncovered (4).
- **Recommendation:** tell developers that pushes may now be blocked and confirm the bypass process.

## 3. GPT-Ada private preview (63)

[GitHub](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/) and [Azure](https://azure.microsoft.com/en-us/blog/gpt-ada-joins-6-3-astra-in-microsoft-foundry-frontier-intelligence-for-the-worlds-hardest-problems-from-the-cloud-customers-trust/) announcements.

- **Status:** private preview for selected customers. Foundry offers Global Standard and US or EU Data Zone Standard deployments.
- **Why these scores:** relevant to architects (4), but limited access caps impact, security, productivity (3) and cost insight (2). New to the blog (4).
- **Recommendation:** apply only with a defined hard problem, and check the data zone requirement first.

## 4 to 8. Shorter items

- **[Public monitoring](https://blog.github.com/changelog/2026-12-22-public-monitoring-adds-alerts-for-generic-patterns/):** generic secrets now appear, possibly including older detections. Needs GitHub Enterprise Cloud with Secret Protection or Advanced Security. High security value (5), little cost or productivity effect. Plan triage capacity.
- **[SARIF webhook](https://blog.github.com/changelog/2026-12-21-new-webhook-event-for-sarif-processing-completion/):** public preview on GitHub.com. Novel (5) and removes polling (productivity 4), otherwise moderate (3). Trial it in pipeline integrations.
- **[Git 2.98](https://blog.github.com/open-source/git/highlights-from-git-2-98/):** Git 3.0 is planned to make SHA-256 and reftable defaults for new repositories. Timing is not fixed. Useful for tooling owners (productivity and novelty 4). Test tooling that assumes SHA-1.
- **[Copilot for JetBrains](https://blog.github.com/changelog/2026-12-24-automations-cron-trigger-and-more-in-copilot-for-jetbrains/):** cron automations in preview, assisted approvals generally available, and remote session creation on by default when remote access is enabled. Mostly developer-level (productivity 4). Review remote access settings.
- **Vector drivers:** generally available in [mssql-python](https://azure.microsoft.com/updates?id=583697) and [tedious](https://azure.microsoft.com/updates?id=583702). Narrow scope. Consider when moving embeddings off JSON strings.

## Research limitations

- Coverage is partial at article level. Text comes from publisher RSS feeds: requests for individual article pages were denied by the run's tool permissions. Azure Updates entries are truncated summaries.
- Linked documentation pages were not opened. Only the GitHub Docs and Microsoft Learn landing pages were fetched, so neither contributed claims.
- The Azure Updates feed had no entries after 21 December. This run cannot tell a holiday pause from a delayed feed.
- The Azure DevOps Blog and VS Code feeds showed no in-window items.
- Only the first page of the GitHub Changelog feed was read. It matched the in-window links on the changelog page, but exhaustiveness is not guaranteed.
- Vendor performance claims were not tested.
- This packet was drafted by Claude Sonnet 5.6, one of the models in the top-ranked item. Review its ranking and wording with that in mind.
