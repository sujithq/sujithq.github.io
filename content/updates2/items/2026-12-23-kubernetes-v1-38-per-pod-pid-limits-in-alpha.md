---
title: "k8s: Kubernetes v1.38: Per-Pod PID Limits in Alpha"
date: 2026-12-23T18:30:00.000Z
slug: kubernetes-v1-38-per-pod-pid-limits-in-alpha
update_categories: ["k8s"]
update_tags: ["kubernetes", "v1.38", "alpha", "pid-limits", "pods", "kubelet", "cgroup-v2", "sig-node"]
update_bullets: ["pids is limit-only: requests.pids and container-level pids fields are rejected.", "All containers in a Pod share the same PID budget; it does not affect QoS or scheduler bin-packing.", "If a Pod requests more than the node ceiling, the kubelet caps it and emits a PIDLimitCapped warning event.", "Valid pids values are 128-16384.", "Pods without limits.pids keep existing node-level behavior.", "Requires Linux with cgroup v2; Pods are rejected on cgroup v1 and Windows nodes.", "The scheduler uses node.status.declaredFeatures to avoid nodes that do not support the feature, but mixed clusters can still send Pods to incompatible cgroup v1 nodes.", "No LimitRange support yet; status.resources does not report the enacted PID limit.", "If cgroupsPerQOS is false, Pod-level cgroups are not created and the PID limit is not enforced.", "Disabling the feature gate and restarting kubelet can cause Pods with limits.pids to be rejected on re-admission."]
timeframes: ["2026-12"]
link: "https://kubernetes.io/blog/2026/12/23/kubernetes-v1-38-per-pod-pid-limits/"
source: "Kubernetes Official Blog"
timeframeKey: "2026-12"
id: "9468DD40CCD13AA8673D772006511A30270BA222749D0CCEF21BFB503DC7EA08"
contentHash: "51F48849C70967E635337B8495AC4ABEA80773AE0C4B298701F9C4C3C5B36210"
draft: false
type: "updates2"
llmSummary: "Kubernetes v1.38 adds an Alpha PerPodPIDLimit feature that lets Pods set their own PID cap with spec.resources.limits.pids. The kubelet enforces the lower of the Pod limit and node podPidsLimit, but the feature is Linux/cgroup v2 only and requires the PerPodPIDLimit gate on both apiserver and kubelet."
---

Kubernetes v1.38 adds an Alpha PerPodPIDLimit feature that lets Pods set their own PID cap with spec.resources.limits.pids. The kubelet enforces the lower of the Pod limit and node podPidsLimit, but the feature is Linux/cgroup v2 only and requires the PerPodPIDLimit gate on both apiserver and kubelet.

- **Source:** [Kubernetes Official Blog](https://kubernetes.io/blog/2026/12/23/kubernetes-v1-38-per-pod-pid-limits/)
