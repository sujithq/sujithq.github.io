---
title: "k8s: Kubernetes v1.38: A Better Way to Configure File Owner of Volume Files"
date: 2026-12-18T18:30:00.000Z
slug: kubernetes-v1-38-a-better-way-to-configure-file-owner-of-volume-files
update_categories: ["k8s"]
update_tags: ["kubernetes", "v1.38", "volumes", "configMap", "secret", "downwardAPI", "projected", "beta", "uid", "pod-security"]
update_bullets: ["The feature addresses workloads that require specific file ownership, such as MongoDB key files and SSHD host keys.", "Before this change, volume files were created as root-owned, often requiring initContainers to run chown.", "That workaround does not work in clusters enforcing the restricted Pod Security Standard, because containers must run as non-root and drop capabilities.", "A new defaultUser field can set the UID for all files in a volume.", "A per-item user field can set the UID for an individual file and overrides defaultUser.", "The release notes point to the Volumes documentation and KEP-5936 for more details."]
timeframes: ["2026-12"]
link: "https://kubernetes.io/blog/2026/12/18/kubernetes-v1-38-atomic-write-volume-user-fields-beta/"
source: "Kubernetes Official Blog"
timeframeKey: "2026-12"
id: "82C506A099456505B04B0FBEB5C9C61BF16472039057683BFD829099DA123B7B"
contentHash: "7DF81C942C81E560FE504A97191CFE96A26DB809D2298B12AF190DAE7B715DFC"
draft: false
type: "updates2"
llmSummary: "Kubernetes v1.38 promotes UID file ownership fields for configMap, secret, downwardAPI, and projected volumes to beta. The AtomicWriteVolumeUserFields feature gate is enabled by default, letting volume- and item-level user settings control file owner UIDs at creation time."
---

Kubernetes v1.38 promotes UID file ownership fields for configMap, secret, downwardAPI, and projected volumes to beta. The AtomicWriteVolumeUserFields feature gate is enabled by default, letting volume- and item-level user settings control file owner UIDs at creation time.

- **Source:** [Kubernetes Official Blog](https://kubernetes.io/blog/2026/12/18/kubernetes-v1-38-atomic-write-volume-user-fields-beta/)
