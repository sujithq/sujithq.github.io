---
title: "k8s: Kubernetes v1.38: Workload-Aware Scheduling Core Is Now Beta"
date: 2026-12-17T18:30:00.000Z
slug: kubernetes-v1-38-workload-aware-scheduling-core-is-now-beta
update_categories: ["k8s"]
update_tags: ["kubernetes", "release-notes", "scheduler", "beta", "workload-aware-scheduling", "gang-scheduling", "topology-aware-scheduling", "preemption", "compositepodgroup", "job-controller", "deployment-controller"]
update_bullets: ["Gang scheduling and workload-aware preemption remain Beta; GA is now targeted for v1.39.", "PlacementFeasible becomes a configurable scheduler extension point; GangScheduling no longer uses Permit and relies on PreEnqueue + PlacementFeasible.", "Scheduler and apiserver enforce consistent preemptionPolicy across all templates in a workload; PodGroups created before v1.38 without the field keep working.", "Workload-aware preemption adds victim-aware node ranking, a Reserve implementation in DefaultPreemption, and clearer metrics for preemptor/victim types.", "Topology-aware scheduling graduates to Beta with percentageOfPlacementsToScore to bound placement checks; default behavior is adaptive if unset.", "TAS now respects nominations from preemption and evaluates nominated placements first; multiple PlacementGenerate plugins are supported by intersecting results.", "CompositePodGroup graduates to Beta in scheduling.k8s.io/v1beta1 with status at every hierarchy level, mutable minGroupCount, stricter hierarchy validation, and a protection finalizer.", "Controller integration APIs are Beta; the building blocks move to k8s.io/api/scheduling/v1, while the v1alpha3 aliases remain for compatibility.", "Job integration is Beta: Jobs can compile spec.scheduling into Workload/PodGroup objects, suspend/resume recreates PodGroups, and invalid/missing scheduling objects set SchedulingBlocked.", "Deployment integration is new in Alpha behind WorkloadWithDeployment; gang scheduling on Deployments requires Recreate.", "Feature gates and API enablement are still off by default; v1beta1 API group and feature gates such as GenericWorkload, TopologyAwareWorkloadScheduling, CompositePodGroup, WorkloadWithJob, and WorkloadWithDeployment must be enabled explicitly.", "Upgrade notes include removing PodGroupPreemptionPolicy from feature gates, switching CompositePodGroup clients from v1alpha3 to v1beta1, and updating dashboards/alerts for renamed scheduler metrics."]
timeframes: ["2026-12"]
link: "https://kubernetes.io/blog/2026/12/17/kubernetes-v1-38-workload-aware-scheduling/"
source: "Kubernetes Official Blog"
timeframeKey: "2026-12"
id: "A3A70363A92D802EA00572F1988F0527308FCEA9CC6946546704B7AD058DAC9C"
contentHash: "D958C17E3184394F907DC4EFA89C8C3C837A144ADCC8B9DBB0C43EBFCFFFD2C8"
draft: false
type: "updates2"
llmSummary: "Kubernetes v1.38 moves the Workload-Aware Scheduling core to Beta: topology-aware scheduling and CompositePodGroup graduate, joining gang scheduling and workload-aware preemption already in Beta. The release focuses on consistency, validation, observability, and performance, while pushing GA for the core workload APIs and controller integration to v1.39."
---

Kubernetes v1.38 moves the Workload-Aware Scheduling core to Beta: topology-aware scheduling and CompositePodGroup graduate, joining gang scheduling and workload-aware preemption already in Beta. The release focuses on consistency, validation, observability, and performance, while pushing GA for the core workload APIs and controller integration to v1.39.

- **Source:** [Kubernetes Official Blog](https://kubernetes.io/blog/2026/12/17/kubernetes-v1-38-workload-aware-scheduling/)
