---
title: "Google Cloud – services and costs"
excerpt: "Choose cloud services and estimate billing before deployment."
slug: google-cloud-costs
original: google-cloud-kustannukset
publishedAt: "2026-12-31"
status: published
author: Jeesitiimi
tags: [Cloud]
---

## Choose a service

Cloud Shell is for interactive development; Cloud Run for web apps and APIs; Compute Engine for VMs; Cloud Storage for files; Cloud SQL for managed databases; Firebase for apps; BigQuery for analytics; Vertex AI / Gemini for AI; Cloud Build for builds; Cloud Workstations for managed development. Pricing depends on the product, usage, region, storage and network traffic.

## Free does not mean unlimited

Eligible new customers receive USD 300 in trial credit for 90 days. Free Tier is a separate monthly allowance and requires a billing account. Paid accounts incur charges above allowances. If you start a trial or upgrade to a paid account on or after 16 November 2026, the credit excludes Gemini platform services. It also excludes Gemini API costs in AI Studio and partner generative AI models offered through managed APIs. Check [Google’s current terms](https://docs.cloud.google.com/free/docs/free-cloud-features).

## Example calculation

Illustrative rates only, not Google prices: a VM at EUR 0.02/hour for 730 hours costs EUR 14.60; 30 GB at EUR 0.10/GB/month costs EUR 3. Total EUR 17.60 before networking, other services and taxes. With a hypothetical applicable VAT of 25.5%, total EUR 22.09. Business tax treatment may differ. A Cloud Shell-only exercise costs EUR 0 within its limits.

## Control costs

Use a separate practice project, check billing account type, estimate regional resources and traffic, and set budgets and service quotas. Budget alerts do not automatically stop charges. Check actual billing and stop unused resources. Disks, backups and IP addresses may still cost money. Delete only your own unneeded resources after backing them up.

Sources: [Free Program](https://docs.cloud.google.com/free/docs/free-cloud-features), [pricing](https://cloud.google.com/pricing), [calculator](https://cloud.google.com/products/calculator). Terms checked December 31, 2026. [Start with Cloud Shell](/en/guides/google-cloud-shell).
