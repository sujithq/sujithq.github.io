---
title: "k8s: Kueue Now Works with Karpenter: Capacity-Aware Admission with CapacityBuffers"
date: 2026-12-08T18:00:00.000Z
slug: kueue-now-works-with-karpenter-capacity-aware-admission-with-capacitybuffers
update_categories: ["k8s"]
update_tags: ["kueue", "karpenter", "capacitybuffer", "autoscaling", "batch", "ai-ml", "alpha", "kubernetes"]
update_bullets: ["Kueue previously had a similar flow for Cluster Autoscaler via ProvisioningRequest, but Karpenter did not support it.", "CapacityBuffer lets Kueue reserve quota, create a buffer for the workload’s Pods, and admit the workload only after Karpenter makes room.", "This avoids admitting jobs into Pending Pods that hold quota while nodes are still being provisioned, which is especially relevant for distributed training jobs.", "If the timeout expires, Kueue gives up waiting, frees the quota, and retries later.", "Required versions: Kueue v0.21+ with alpha APIs and CapacityBufferACC enabled; Karpenter v1.14+ with its alpha CapacityBuffer feature gate enabled.", "Example config uses CapacityBufferConfig to name managed resources, such as nvidia.com/gpu, and optionally set timeoutSeconds.", "Current limitations: CapacityBuffers are deleted once Pods are created; autoscalers report status differently; Karpenter does not distinguish temporarily unavailable capacity from impossible-to-provision capacity."]
timeframes: ["2026-12"]
link: "https://kubernetes.io/blog/2026/12/08/kueue-karpenter-capacitybuffers/"
source: "Kubernetes Official Blog"
timeframeKey: "2026-12"
id: "A1BCED65675CE44BFAC1E812D13C25EA177FEE84DF121E7244BDBA2E83AF8810"
contentHash: "8523900D563D9B05632DF029A56CDB958930EDCF92933D29E7B7208F2663CD15"
draft: false
type: "updates2"
llmSummary: "Kueue v0.21 adds an alpha CapacityBuffer admission check for Karpenter-backed clusters, so Kueue waits for Karpenter to report capacity before admitting workloads. If capacity does not appear before the configured timeout, Kueue releases quota and requeues the workload."
---

Kueue v0.21 adds an alpha CapacityBuffer admission check for Karpenter-backed clusters, so Kueue waits for Karpenter to report capacity before admitting workloads. If capacity does not appear before the configured timeout, Kueue releases quota and requeues the workload.

- **Source:** [Kubernetes Official Blog](https://kubernetes.io/blog/2026/12/08/kueue-karpenter-capacitybuffers/)
