# Pricing Sources

Model pricing is defined in [`src/lib/data/models.ts`](./src/lib/data/models.ts). Each model entry includes the provider's pricing URL in its `source` field.

- OpenAI: https://openai.com/api/pricing/
- Anthropic: https://www.anthropic.com/pricing#api
- Google Gemini: https://ai.google.dev/gemini-api/docs/pricing









# Pricing Sources

Every price used by the cost engine is listed here with its official source and the date it was checked.

**Units:** USD per 1M tokens, unless stated otherwise.
**Rules:**
- A "-" means the provider does not list that price for that model (not offered or not published). No numbers are estimated.
- Deprecated models are recorded for completeness but are not used by the cost engine.

---

## OpenAI

- **Source:** https://developers.openai.com/api/docs/pricing?latest-pricing-expanded=true&latest-pricing=standard
- **Checked on:** 2026-12-18
- **Speed tier recorded:** Standard (Fast and Ultrafast are not modelled)
- **Context rate recorded:** Short (requests up to 272,000 input tokens, including cached input). Above 272,000 input tokens, the page applies Long rates to all input and output tokens in that request.

### 1. Standard prices, current models (Short rates)

| Model | Input | Output | Cached input | Cache write (30m) | Cache write (12h) |
|---|---|---|---|---|---|
| gpt-6.3-astra | $8.00 | $40.00 | $0.40 | $10.00 | $20.00 |
| gpt-6.2-sol | $2.00 | $10.00 | $0.10 | $2.50 | $5.00 |
| gpt-6.1-terra | $1.00 | $5.00 | $0.05 | $1.25 | $2.50 |
| gpt-6-luna | $0.10 | $0.50 | $0.01 | $0.125 | $0.25 |
| gpt-6.2-astra | $8.00 | $40.00 | $0.40 | $10.00 | $20.00 |
| gpt-6-astra | $10.00 | $50.00 | $1.00 | $12.50 | $25.00 |
| gpt-6.1-sol | $2.00 | $10.00 | $0.10 | $2.50 | $5.00 |
| gpt-6-sol | $2.00 | $10.00 | $0.20 | $2.50 | $5.00 |
| gpt-5.6-sol | $5.00 | $30.00 | $0.50 | $6.25 | $12.50 |
| gpt-5.6-terra | $2.00 | $12.00 | $0.20 | $2.50 | $5.00 |
| gpt-5.6-luna | $0.20 | $1.20 | $0.02 | $0.25 | $0.50 |
| gpt-5.5 | $5.00 | $30.00 | $0.50 | - | - |
| gpt-5.5-pro | $30.00 | $180.00 | - | - | - |
| gpt-5.4 | $2.50 | $15.00 | $0.25 | - | - |
| gpt-5.4-pro | $30.00 | $180.00 | - | - | - |

### 2. Standard prices, older models

These models list no cache write prices.

| Model | Status | Input | Output | Cached input |
|---|---|---|---|---|
| gpt-5.4-mini | Active | $0.75 | $4.50 | $0.075 |
| gpt-5.4-nano | Deprecated | $0.20 | $1.25 | $0.02 |
| gpt-5.2 | Active | $1.75 | $14.00 | $0.175 |
| gpt-5.2-pro | Active | $21.00 | $168.00 | - |
| gpt-5.1 | Deprecated | $1.25 | $10.00 | $0.125 |
| gpt-4.1 | Deprecated | $2.00 | $8.00 | $0.50 |
| gpt-4.1-mini | Deprecated | $0.40 | $1.60 | $0.10 |
| gpt-4o | Deprecated | $2.50 | $10.00 | $1.25 |
| gpt-4o-mini | Deprecated | $0.15 | $0.60 | $0.075 |

### 3. Batch prices, current models (Short rates)

For gpt-6.3-astra, gpt-6.2-astra and gpt-6.2-sol, these rates apply only to the Batch API. These three models do not support Flex processing.

| Model | Input | Output | Cached input | Cache write (30m) | Cache write (12h) |
|---|---|---|---|---|---|
| gpt-6.3-astra | $4.00 | $20.00 | $0.20 | $5.00 | $10.00 |
| gpt-6.2-sol | $1.00 | $5.00 | $0.05 | $1.25 | $2.50 |
| gpt-6.1-terra | $0.50 | $2.50 | $0.025 | $0.625 | $1.25 |
| gpt-6-luna | $0.05 | $0.25 | $0.005 | $0.0625 | $0.125 |
| gpt-6.2-astra | $4.00 | $20.00 | $0.20 | $5.00 | $10.00 |
| gpt-6-astra | $5.00 | $25.00 | $0.50 | $6.25 | $12.50 |
| gpt-6.1-sol | $1.00 | $5.00 | $0.05 | $1.25 | $2.50 |
| gpt-6-sol | $1.00 | $5.00 | $0.10 | $1.25 | $2.50 |
| gpt-5.6-sol | $2.50 | $15.00 | $0.25 | $3.125 | $6.25 |
| gpt-5.6-terra | $1.00 | $6.00 | $0.10 | $1.25 | $2.50 |
| gpt-5.6-luna | $0.10 | $0.60 | $0.01 | $0.125 | $0.25 |
| gpt-5.5 | $2.50 | $15.00 | $0.25 | - | - |
| gpt-5.5-pro | $15.00 | $90.00 | - | - | - |
| gpt-5.4 | $1.25 | $7.50 | $0.13 | - | - |
| gpt-5.4-pro | $15.00 | $90.00 | - | - | - |

### 4. Batch prices, older models

| Model | Status | Input | Output | Cached input |
|---|---|---|---|---|
| gpt-5.4-mini | Active | $0.375 | $2.25 | $0.0375 |
| gpt-5.4-nano | Deprecated | $0.10 | $0.625 | $0.01 |
| gpt-5.2 | Active | $0.875 | $7.00 | $0.0875 |
| gpt-5.2-pro | Active | $10.50 | $84.00 | - |
| gpt-5.1 | Deprecated | $0.625 | $5.00 | $0.0625 |
| gpt-4.1 | Deprecated | $1.00 | $4.00 | - |
| gpt-4.1-mini | Deprecated | $0.20 | $0.80 | - |
| gpt-4o | Deprecated | $1.25 | $5.00 | - |
| gpt-4o-mini | Deprecated | $0.075 | $0.30 | - |

### 5. Flex prices

Flex is available only for the models below. The prices are identical to the Batch prices in section 4.

| Model | Status | Input | Output | Cached input |
|---|---|---|---|---|
| gpt-5.4-mini | Active | $0.375 | $2.25 | $0.0375 |
| gpt-5.4-nano | Deprecated | $0.10 | $0.625 | $0.01 |
| gpt-5.2 | Active | $0.875 | $7.00 | $0.0875 |
| gpt-5.1 | Deprecated | $0.625 | $5.00 | $0.0625 |

### Models used by the cost engine

| Model | Class | Why |
|---|---|---|
| gpt-6.3-astra | flagship | Highest-priced current model |
| gpt-6.2-sol | mid | Mid-priced current model |
| gpt-6.1-terra | mid | Lower mid-priced current model |
| gpt-6-luna | small | Lowest-priced current model |

The class labels are my own grouping by price position within OpenAI's lineup. They are not names given by OpenAI.

### Assumptions and notes

1. **Short rates only.** Requests above 272,000 input tokens use Long rates on the source page. The cost engine models Short rates only, because typical workloads are well below that limit. Workloads with an average input above 272,000 tokens per call are outside the tool's supported range.
2. **Standard speed only.** Fast and Ultrafast tiers are not modelled.
3. **Batch discount.** Every Batch input and output price in sections 3 and 4 is exactly 50% of the matching Standard price, so the engine uses a 50% batch discount for OpenAI. Cached-input batch prices follow the same 50% pattern, except where the page lists "-".
4. **gpt-5.4 batch cached input** is listed on the page as $0.13, while 50% of the Standard cached price ($0.25) is $0.125. The page value is recorded as shown, and the difference is treated as rounding.
5. **Cache write price.** The engine uses the 30-minute write price. The 12-hour write price is recorded for reference only.
6. **Deprecated models** (gpt-5.4-nano, gpt-5.1, gpt-4.1, gpt-4.1-mini, gpt-4o, gpt-4o-mini) are recorded but excluded from recommendations.
7. **Models with no cache price** (the "-pro" models, plus gpt-4.1, gpt-4.1-mini, gpt-4o and gpt-4o-mini in Batch) are treated as not supporting that lever.

---

## Meterline committed-capacity discount

- A flat **20% off list price**, as stated in the assignment brief. This is an assumption given by the brief, not a provider price.