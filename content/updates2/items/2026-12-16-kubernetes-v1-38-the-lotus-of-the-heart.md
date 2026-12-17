---
title: "k8s: Kubernetes v1.38: The Lotus of the Heart"
date: 2026-12-16T00:00:00.000Z
slug: kubernetes-v1-38-the-lotus-of-the-heart
update_categories: ["k8s"]
update_tags: ["kubernetes", "release-notes", "changelog", "v1.38", "stable", "beta", "alpha", "deprecations", "api-server", "kubectl", "scheduling", "node"]
update_bullets: ["Stable: Pod-level resources and in-place Pod-level resize; enabled by default on Linux nodes, with a swap-behavior change for LimitedSwap nodes.", "Stable: DRA partitionable devices, DRA consumable capacity, and DRA device binding conditions.", "Stable: kubectl exec/attach/cp/port-forward now use WebSockets by default; SPDY opt-out env vars were removed.", "Stable: kuberc graduates to Stable with kubectl.config.k8s.io/v1; old v1alpha1/v1beta1 remain readable but are deprecated.", "Stable: informer list streaming reduces apiserver memory use; WatchList and WatchListClient are locked on.", "Stable: stricter IP/CIDR validation rejects leading-zero IPv4, IPv4-mapped IPv6, and ambiguous CIDRs; existing invalid stored values may remain until updated.", "Beta: gRPC probe TLS support, CRI list streaming, custom container stop signals, Windows CPU/memory affinity, API server write throughput improvements, and h2c HTTP/2 probes.", "Beta: workload-aware scheduling expands to topology-aware scheduling, CompositePodGroup API, reusable scheduling APIs, Job integration, and workload-aware preemption uses GenericWorkload.", "Alpha: dynamic Pods via pods/dynamic subresource allow adding/removing containers and node-local ephemeral volumes in eligible Linux Pods.", "Alpha: API server can authenticate to admission webhooks using short-lived bound service account tokens.", "Alpha: per-container ulimits, EvictionRequest API, leader election recovery for controller managers, and selectable kubelet certificate key algorithms.", "Removed/deprecated: metrics.k8s.io/v1alpha1 and apidiscovery.k8s.io/v2beta1 removed; several long-stable feature gates were removed; kubectl /openapi/v2 usage is gone; kubectl kuberc allowlist entries now use command instead of name."]
timeframes: ["2026-12"]
link: "https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/"
source: "Kubernetes Official Blog"
timeframeKey: "2026-12"
id: "C62143FC9D8DC4754F7BAD88955CA8D3E1FB24DAB7ECDFBDF00AA8EB6F655A3B"
contentHash: "3E9FE25E8610DBE0EC6E81D04C7847994BDB0068EA34DBCBA71CEACD350CC6D7"
draft: false
type: "updates2"
llmSummary: "Kubernetes v1.38 includes 69 enhancements: 12 Stable, 28 Beta, and 29 Alpha. Key changes include Pod-level resources and in-place Pod resize graduating to Stable, DRA partitionable devices and new kubectl WebSocket streaming becoming Stable, kuberc reaching Stable, plus several API, scheduling, probe, Windows affinity, and security updates."
---

Kubernetes v1.38 includes 69 enhancements: 12 Stable, 28 Beta, and 29 Alpha. Key changes include Pod-level resources and in-place Pod resize graduating to Stable, DRA partitionable devices and new kubectl WebSocket streaming becoming Stable, kuberc reaching Stable, plus several API, scheduling, probe, Windows affinity, and security updates.

- **Source:** [Kubernetes Official Blog](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/)
