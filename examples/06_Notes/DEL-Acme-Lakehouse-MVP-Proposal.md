---
type: deliverable
activity: "[[ACT-Acme-Lakehouse-MVP]]"
project: "[[Acme Data Platform Migration]]"
client: "[[Acme Corporation]]"
status: review
delivered_date: 
created: 2026-06-09
created_by: AI
last_modified_by: AI
sample: true
tags:
  - deliverable
---

# DEL-Acme-Lakehouse-MVP-Proposal

> Sample deliverable. The authoritative source of its own content. Open points and tasks live in the linked Activity Master, not here.

## Executive Summary
Acme can move from fragmented on-prem analytics to a governed lakehouse without a disruptive big-bang migration. We propose a focused MVP on the supply-chain domain, delivered on Databricks with Unity Catalog for governance, proving the pattern in eight weeks before an enterprise rollout.

## Context and Objectives
Acme's analytics today are split across siloed marts with no shared governance, which slows reporting and makes lineage hard to demonstrate to auditors. The objective is a single, governed platform that the existing engineering team can own, starting where the business value is clearest.

## Proposed Solution
A lakehouse architecture with a medallion layout (bronze/silver/gold), Unity Catalog as the governance plane, and a thin landing zone aligned to Acme's security baseline. The MVP ingests three supply-chain sources and exposes two certified gold tables.

## Implementation Approach and Phases
1. Landing zone & workspace hardening (week 1-2)
2. Ingestion + bronze/silver for supply-chain (week 3-5)
3. Gold tables, certification, handover (week 6-8)

## Economic Estimate
Indicative effort for the enterprise rollout that follows the MVP is bounded by the confirmed €320k ceiling; the MVP itself is a fixed-scope engagement sized separately.

## Assumptions
- Databricks workspace and Unity Catalog are available in Acme's tenant.
- Acme provides read access to the three supply-chain source systems by week 2.
