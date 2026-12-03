---
title: "k8s: Beyond CPU Utilization: Using PSI to Diagnose Kubernetes Resource Contention"
date: 2026-12-01T18:00:00.000Z
slug: beyond-cpu-utilization-using-psi-to-diagnose-kubernetes-resource-contention
update_categories: ["k8s"]
update_tags: ["kubernetes", "psi", "cpu", "performance", "contention", "throttling", "kubelet", "linux"]
update_bullets: ["CPU PSI measures time when at least one task was runnable but waiting for CPU (`some`), reported as `avg10`, `avg60`, and `avg300`; the article focuses on `avg10`.", "Kubernetes kubelet Summary API exposes node, pod, and container PSI; Prometheus/cAdvisor exposes container CPU pressure as `container_pressure_cpu_waiting_seconds_total`.", "Run A: 1 pod with 2 busy loops on 2 CPUs showed ~2001m CPU usage and very low CPU pressure (~0.33%), meaning the workload fit the CPU it had.", "Run B: 3 pods with 6 busy loops on the same 2 CPUs showed the same ~2001m CPU usage but very high CPU pressure (~99.63%), indicating runnable tasks were waiting on CPU.", "Per-pod `kubectl top` in Run B showed lower CPU usage per pod, but PSI showed high waiting for each pod, making contention visible.", "Run C: 1 pod with 2 busy loops but a 500m CPU limit showed lower usage (~517m) and high CPU pressure (~75.2%) despite spare node capacity; throttling counters indicated the pod was limited by CFS quota, not node contention.", "The article recommends interpreting PSI alongside utilization and throttling counters, and comparing pressure to a workload’s own baseline rather than using a fixed threshold.", "Reproduction details require Linux with cgroup v2, PSI-enabled kernel, kind v0.33.0, Kubernetes v1.36.1, metrics-server, and a two-node kind cluster pinned to separate CPU sets."]
timeframes: ["2026-12"]
link: "https://kubernetes.io/blog/2026/12/01/using-psi-to-diagnose-kubernetes-resource-contention/"
source: "Kubernetes Official Blog"
timeframeKey: "2026-12"
id: "DF60D2A95A65EBD88F9E06142B99921B3D79A791A204917D642A55665CE54E5D"
contentHash: "9DB0EDA04C25FCA058EB07E2BAC4EA15465E052EA8C82D191AA662BB90AF86E0"
draft: false
type: "updates2"
llmSummary: "The article explains that Kubernetes v1.36 exposes Linux Pressure Stall Information (PSI) for CPU, and shows how PSI can distinguish between CPU saturation, CPU contention, and CPU throttling when `kubectl top` alone only shows utilization. It uses three kind-based experiments to demonstrate that similar CPU usage can correspond to very different CPU waiting times."
---

The article explains that Kubernetes v1.36 exposes Linux Pressure Stall Information (PSI) for CPU, and shows how PSI can distinguish between CPU saturation, CPU contention, and CPU throttling when `kubectl top` alone only shows utilization. It uses three kind-based experiments to demonstrate that similar CPU usage can correspond to very different CPU waiting times.

- **Source:** [Kubernetes Official Blog](https://kubernetes.io/blog/2026/12/01/using-psi-to-diagnose-kubernetes-resource-contention/)
