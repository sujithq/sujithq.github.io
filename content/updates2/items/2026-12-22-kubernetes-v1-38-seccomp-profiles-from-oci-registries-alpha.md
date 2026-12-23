---
title: "k8s: Kubernetes v1.38: Seccomp profiles from OCI registries (alpha)"
date: 2026-12-22T18:30:00.000Z
slug: kubernetes-v1-38-seccomp-profiles-from-oci-registries-alpha
update_categories: ["k8s"]
update_tags: ["kubernetes", "v1.38", "alpha", "seccomp", "OCI", "security-profiles", "cri-o", "kubelet", "scheduler"]
update_bullets: ["Requires feature gate enabled on API server and kubelet, plus container runtime support; CRI-O supports it in v1.38 and containerd support is still in progress.", "New seccompProfile type OCI uses oci.ref with a registry URL pinned by sha256/384/512 digest; tags and registry-less references are rejected.", "Kubelet pulls profiles before sandbox creation and again before container start/restart, using the same auth sources as image pulls; failures keep the Pod Pending or the container blocked.", "Events and metrics were added: SecurityProfilePulled, SecurityProfilePullFailed, SecurityProfileRejected, and kubelet_security_profile_pull_duration_seconds.", "Profiles are merged by intersection with a base profile; base can be RuntimeDefault or a Localhost profile, and CRI-O logs constrained merges.", "Scheduler only places OCI-profile Pods on nodes that declare the feature; direct nodeName binding can fail or, on older kubelets, run unconfined.", "Alpha limitations: seccomp only, no AppArmor yet; privileged containers cannot use OCI profiles; baseline/restricted Pod Security Standards reject them; older kubelets before v1.38 may run them Unconfined if bypassing scheduling.", "Pulled profiles are shared by digest across Pods on the node without rechecking each Pod's registry credentials, because profiles are treated as non-secret artifacts.", "Idle pulled profiles are garbage-collected after imageMaximumGCAge; if set to 0, GC is disabled."]
timeframes: ["2026-12"]
link: "https://kubernetes.io/blog/2026/12/22/kubernetes-v1-38-seccomp-profiles-from-oci-registries-alpha/"
source: "Kubernetes Official Blog"
timeframeKey: "2026-12"
id: "670722D3F6E2772C85E7A978BC53AD422B50DB0DA293FE0270108088E42A4AD6"
contentHash: "9B34F2EF6EB6502A989D105AFA862035AEBD213C07821717E1630591797FF65B"
draft: false
type: "updates2"
llmSummary: "Kubernetes v1.38 adds alpha support for loading seccomp profiles from OCI registries via the new SecurityProfileOCI feature gate. Pods reference a digest-pinned OCI artifact, kubelet pulls it through the runtime, and the runtime merges it with a base profile so the OCI profile can only further restrict syscalls."
---

Kubernetes v1.38 adds alpha support for loading seccomp profiles from OCI registries via the new SecurityProfileOCI feature gate. Pods reference a digest-pinned OCI artifact, kubelet pulls it through the runtime, and the runtime merges it with a base profile so the OCI profile can only further restrict syscalls.

- **Source:** [Kubernetes Official Blog](https://kubernetes.io/blog/2026/12/22/kubernetes-v1-38-seccomp-profiles-from-oci-registries-alpha/)
