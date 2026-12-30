---
title: "k8s: Kubernetes v1.38: Scaling API Server Write Throughput by Cutting Allocations"
date: 2026-12-29T18:30:00.000Z
slug: kubernetes-v1-38-scaling-api-server-write-throughput-by-cutting-allocations
update_categories: ["k8s"]
update_tags: ["Kubernetes", "v1.38", "kube-apiserver", "etcd", "Go GC", "write throughput", "allocations", "watch cache", "server-side apply", "scalability"]
update_bullets: ["Per-request allocations dropped about 30% overall; update and patch allocations fell 40%, and watch allocations fell 73%.", "API server write throughput scaled roughly in proportion to the lower allocation rate without changing etcd performance.", "Healthy Pod write ceiling increased from 1,800 QPS in v1.36 to 3,000 QPS in v1.37 and 4,800 QPS in v1.38.", "At 1,000 QPS, API server CPU dropped from 15.6 cores to 7.1 cores, and allocation rate dropped from 4.66 GB/s to 1.69 GB/s.", "Watch list/stream work from KEP-3157 reached GA; changes included removing some DeepCopy calls, streaming iterators, indexed filtered events, and disabling WithPrevKV on storage watches.", "Server-Side Apply improvements included shared managedFields strings via string interning and an option to avoid fetching managedFields from kube-apiserver.", "Declarative validation and CEL admission saw allocation reductions from zero-copy struct conversions, removing scalar boxing, and fixing CEL ObjectVal.", "New benchmark harnesses measure per-request allocations and end-to-end write throughput, including BenchmarkRequestCost and ClusterLoader2-based tests.", "Conflict retries now wait for the watch cache and read from immutable cache snapshots, reducing repeated decoding and making overload behavior more predictable.", "WatchCacheStallResume adopts synced/unsynced watcher behavior; stalled watchers are marked unsynced instead of forcing healthy watchers to stall, reducing watcher terminations by 100×.", "The reduction in allocations enabled 5,000-node scale tests to reach 4.5 GB of total Pod resources, triple the v1.37 footprint.", "ConsistentGetFromCache and WatchCacheStallResume are beta/default in kube-apiserver; future work targets eliminating whole-object decode/encode for small updates and removing managedFields."]
timeframes: ["2026-12"]
link: "https://kubernetes.io/blog/2026/12/29/kubernetes-v1-38-api-server-write-throughput/"
source: "Kubernetes Official Blog"
timeframeKey: "2026-12"
id: "8A1D89FD3E6102E21689EFE47EB008468596FAED4B0BDE18400EA66FA51389AC"
contentHash: "F9ED48E8708859AA00F525EE57AD94D0676D73E56B7C8DFDEB52E3612BCCAFB0"
draft: false
type: "updates2"
llmSummary: "Kubernetes v1.38 reduces kube-apiserver write-path allocations and adds cache/fallback improvements, raising the healthy Pod write ceiling from 1,800 QPS to 4,800 QPS and cutting API server CPU at 1,000 QPS by 54%. The release also makes ConsistentGetFromCache and WatchCacheStallResume beta/default, improving burst handling and reducing watcher terminations."
---

Kubernetes v1.38 reduces kube-apiserver write-path allocations and adds cache/fallback improvements, raising the healthy Pod write ceiling from 1,800 QPS to 4,800 QPS and cutting API server CPU at 1,000 QPS by 54%. The release also makes ConsistentGetFromCache and WatchCacheStallResume beta/default, improving burst handling and reducing watcher terminations.

- **Source:** [Kubernetes Official Blog](https://kubernetes.io/blog/2026/12/29/kubernetes-v1-38-api-server-write-throughput/)
