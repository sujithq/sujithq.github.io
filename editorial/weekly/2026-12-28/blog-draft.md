+++
title = 'New Copilot models: check your policy first'
slug = 'copilot-model-policy-data-retention'
date = '2026-12-28 18:00:00+01:00'
lastmod = '2026-12-28 18:00:00+01:00'
draft = true
tags = ["GitHub Copilot", "Governance", "AI Models"]
categories = ["GitHub"]
series = ["GitHub Copilot"]
layout = "single"
description = "Claude Opus 5.6 and Sonnet 5.6 arrived in Copilot with different defaults. Here is what administrators should check."

[params]
    cover = true
    author = "sujith"
    cover_prompt = '''A clean technical illustration of two AI model switches on a governance control panel, one on and one off, with a data shield, blue and purple tones, no text'''
+++

On 21 December 2026, GitHub [announced that Claude Opus 5.6 and Claude Sonnet 5.6 are generally available in GitHub Copilot](https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/). The two models do not arrive with the same defaults, so check your policy before you tell teams to try them.

## Who gets which model

| Model | Copilot plans | Positioning by GitHub |
| --- | --- | --- |
| Claude Opus 5.6 | Pro+, Max, Business, Enterprise | Agentic coding, long-running tasks, complex knowledge work |
| Claude Sonnet 5.6 | Pro, Pro+, Max, Business, Enterprise | Everyday coding, agentic work, knowledge work |

Rollout is gradual, so a model may not appear in your model picker yet.

## The defaults differ

**Sonnet 5.6** follows normal default model enablement. New models are enabled automatically unless an administrator has turned off the global default or explicitly disables the model.

**Opus 5.6** depends on your data retention position:

- Eligible enterprises enrolled in zero data retention (ZDR): it follows the enterprise's normal default model enablement policy.
- All other organisations: it is off by default. An administrator must review the data retention notice and enable the policy.

## What data retention means here

When Opus 5.6 is used without ZDR, Anthropic retains data, including prompts and outputs, to operate safety classifiers that detect harmful use. GitHub states that this data is not used to train Anthropic's models. See [hosting of models for GitHub Copilot](https://docs.github.com/en/copilot/reference/ai-models/model-hosting#anthropic-models) for details.

If you need ZDR, contact your GitHub account team. GitHub Support cannot determine eligibility or enable access. After approval, a Copilot Business or Enterprise administrator still has to enable the Opus 5.6 policy.

## Cost

Both models are billed at provider list pricing under usage-based billing. Check [models and pricing](https://docs.github.com/copilot/reference/copilot-billing/models-and-pricing) before making either a team default.

GitHub reports that in early testing Opus 5.6 used fewer steps than Opus 5.5, and that Sonnet 5.6 solved more multistep coding tasks than Sonnet 5.5. These are vendor results, not my measurements. Compare cost and quality on your own tasks.

## A decision checklist

These are suggestions rather than GitHub requirements:

1. Check whether your global default enables new models automatically.
2. Decide explicitly whether Sonnet 5.6 should be enabled.
3. Ask your security or privacy owner to review Opus 5.6 retention before enabling it.
4. Record the decision, its owner and a review date.
5. Run a small evaluation and watch usage before wider rollout.

You can manage access through [Copilot policy settings](https://docs.github.com/copilot/how-tos/administer-copilot/manage-for-organization/manage-policies).

## Recap

General availability does not mean the same thing is switched on for everyone. Check the global default, make the retention decision deliberately and measure cost before standardising on a model.
