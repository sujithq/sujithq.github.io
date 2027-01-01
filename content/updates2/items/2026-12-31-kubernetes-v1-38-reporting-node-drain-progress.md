---
title: "k8s: Kubernetes v1.38: Reporting Node Drain Progress"
date: 2026-12-31T18:30:00.000Z
slug: kubernetes-v1-38-reporting-node-drain-progress
update_categories: ["k8s"]
update_tags: ["kubernetes", "v1.38", "kubectl", "node-lifecycle", "drain", "alpha", "conditions"]
update_bullets: ["Disabled by default; enable with `KUBECTL_DRAIN_NODE_CONDITIONS=true` for `kubectl drain` and `kubectl uncordon` on kubectl v1.38+.", "`DrainInProgress=True` while draining is active; `Drained=True` when the selected drain criteria are met.", "Reported reasons include `KubectlDrainStarted`, `KubectlDrainCompleted`, `KubectlDrainFailed`, and `KubectlUncordoned`.", "`Drained` has a narrow meaning: it only means the criteria for that specific `kubectl drain` invocation were satisfied.", "The conditions are written to the Node status subresource, so the user needs `patch` permission on `nodes/status`.", "Condition reporting is best effort; if status updates fail, kubectl warns and keeps the drain command result unchanged.", "A failed process or host can leave stale `DrainInProgress=True`; administrators can inspect timestamps and clear or correct stale state.", "Library users of kubectl drain do not get this automatically; they must configure the drain helper's `ConditionReporter`.", "This is part of broader Specialized Lifecycle Management work and builds on other Node lifecycle conditions such as maintenance and graceful shutdown."]
timeframes: ["2026-12"]
link: "https://kubernetes.io/blog/2026/12/31/kubernetes-v1-38-kubectl-drain-node-conditions/"
source: "Kubernetes Official Blog"
timeframeKey: "2026-12"
id: "2768DD01CFBC1EA16D96B94F39F47788976AD2AD41FEF3BCB050BE4C5CBCF35A"
contentHash: "1F666035CC39463E9B2B8E3EED5B2C3FDEA06B0DE8EE91285026DBEDBE3F854B"
draft: false
type: "updates2"
llmSummary: "Kubernetes v1.38 adds an alpha feature where `kubectl drain` can publish Node lifecycle conditions to show drain progress. It introduces `DrainInProgress` and `Drained`, and `kubectl uncordon` can clear them when the feature is enabled."
---

Kubernetes v1.38 adds an alpha feature where `kubectl drain` can publish Node lifecycle conditions to show drain progress. It introduces `DrainInProgress` and `Drained`, and `kubectl uncordon` can clear them when the feature is enabled.

- **Source:** [Kubernetes Official Blog](https://kubernetes.io/blog/2026/12/31/kubernetes-v1-38-kubectl-drain-node-conditions/)
