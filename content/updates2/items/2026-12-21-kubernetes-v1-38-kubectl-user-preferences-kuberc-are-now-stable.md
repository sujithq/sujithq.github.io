---
title: "k8s: Kubernetes v1.38: kubectl user preferences (kuberc) are now stable"
date: 2026-12-21T18:30:00.000Z
slug: kubernetes-v1-38-kubectl-user-preferences-kuberc-are-now-stable
update_categories: ["k8s"]
update_tags: ["kubernetes", "kubectl", "kuberc", "cli", "release-notes", "stable"]
update_bullets: ["Default kuberc location is ~/.kube/kuberc; kubectl kuberc view can generate a default file if missing.", "Recommended defaults include --server-side=true for kubectl apply and --interactive=true for kubectl delete.", "Aliases can map short names to kubectl commands with preset options, e.g. kubectl gj -> kubectl get -o json.", "The defaults section lets users set command-specific default flag values.", "Credential plugin policy adds controls for exec plugins: AllowAll (default), DenyAll, or Allowlist.", "DenyAll is recommended in the post because it blocks all exec plugins.", "kubectl kuberc has two subcommands: view and set.", "Verbose debug output for kuberc issues is available at -v=5."]
timeframes: ["2026-12"]
link: "https://kubernetes.io/blog/2026/12/21/kubernetes-v1-38-kubectl-kuberc-stable/"
source: "Kubernetes Official Blog"
timeframeKey: "2026-12"
id: "179A5AFC5A93431536BC746872FAD5AC2CEEF798E739BBD6EF389DE7F2D9D500"
contentHash: "6CECCE0332115ED18722D27FFE28CA534C7FC62FE3498E95A1D4C9DC91AA3DA3"
draft: false
type: "updates2"
llmSummary: "Kubernetes v1.38 makes kubectl user preferences (kuberc) stable. Kuberc lets users define aliases, per-command default flags, and credential plugin execution policy in a config file loaded by kubectl."
---

Kubernetes v1.38 makes kubectl user preferences (kuberc) stable. Kuberc lets users define aliases, per-command default flags, and credential plugin execution policy in a config file loaded by kubectl.

- **Source:** [Kubernetes Official Blog](https://kubernetes.io/blog/2026/12/21/kubernetes-v1-38-kubectl-kuberc-stable/)
