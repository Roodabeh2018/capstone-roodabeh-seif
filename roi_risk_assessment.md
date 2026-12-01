# ROI and risk assessment

All values in EUR. "Month" = the 4 weeks of the synthetic dataset. Prices checked 30 November 2026. Every number below comes from the assumptions table; change an assumption and the result changes with it.

## Assumptions

| # | Assumption | Value | Source |
|---|---|---|---|
| A1 | Lost contacts per month (missed calls + unanswered WhatsApp) | 196 | synthetic dataset |
| A2 | Share of lost contacts the assistant recovers | 70% (137 orders) | estimate; conservative case 30% |
| A3 | Average order value | €22.59 | synthetic dataset |
| A4 | Gross margin after food and packaging | 65% | estimate (food cost about 35%) |
| A5 | Phone orders that move to WhatsApp | 40% of 901 = 360 per month | estimate |
| A6 | Staff time per phone order | 3 minutes | estimate |
| A7 | Staff cost | €16.82/h (€13.90 minimum wage × 1.21 employer costs) | [Bundesregierung](https://www.bundesregierung.de/breg-de/aktuelles/mindestlohn-2026-2364720); employer share estimated |
| A8 | Conversations via WhatsApp per month | 843 (483 existing + 360 moved) | calculated |
| A9 | Bot replies and AI calls per conversation | 4 | estimate |
| A10 | WhatsApp service message price (Germany) | first 1,000/month free, then €0.0456 | [Meta pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), [meetergo](https://help.meetergo.com/en/integrations/automation/whatsapp-pricing) |
| A11 | AI cost per call | $0.000113 (measured, 353 tokens, `gpt-4o-mini`) | LangSmith trace |
| A12 | Build effort | 8 days | own estimate after building POC and MVP |
| A13 | Market day rate | €824 (€103/h × 8 h) | [Freelancer-Kompass 2026](https://www.freelancermap.de/freelancer-kompass/einkommen) |

## Upfront costs

| Item | Market price | Introductory offer to this client |
|---|---|---|
| Build: WhatsApp connection, order flow, rules, kitchen approval, testing, training (8 days) | €6,592 | €500 |
| Meta WhatsApp Business account, n8n setup | €0 | €0 |
| **Total upfront** | **€6,592** | **€500** |

The ROI below uses the **market price**, so the business case does not depend on a friendship discount.

## Ongoing costs per month

| Item | Calculation | Cost |
|---|---|---|
| WhatsApp messages | 843 × 4 = 3,372 replies − 1,000 free = 2,372 × €0.0456 | €108.16 |
| n8n, self-hosted on a small EU server | about $5–7/month ([nocode.mba](https://www.nocode.mba/articles/n8n-pricing)) | €7.00 |
| OpenAI | 3,372 × $0.000113 ≈ $0.38, rounded up | €0.50 |
| Support and maintenance | fixed | €50.00 |
| **Total ongoing** | | **€165.66** (≈ €166) |

## Quantified business value per month

| Value | Calculation | Value |
|---|---|---|
| Recovered orders (gross margin) | 137 × €22.59 × 65% | €2,012 |
| Staff time saved | 360 × 3 min = 18 h × €16.82 | €303 |
| **Total** | | **€2,315** |

Not counted: fewer wrong orders, fewer interruptions in the kitchen, commission avoided when customers order directly instead of via Lieferando (13–30%).

## ROI

ROI = (Net benefit / Total cost) × 100, where Net benefit = Total value − Total cost.

| Scenario | Period | Total cost | Total value | Net benefit | ROI |
|---|---|---|---|---|---|
| Expected (70% recovered), market price | 12 months | €6,592 + 12 × €165.66 = €8,580 | €27,780 | €19,200 | **224%** |
| Expected (70% recovered), market price | 36 months | €6,592 + 36 × €165.66 = €12,556 | €83,340 | €70,784 | **564%** |
| Conservative (30% recovered, value €1,169/month), market price | 12 months | €8,580 | €14,028 | €5,448 | **63%** |
| Conservative (30% recovered), market price | 36 months | €12,556 | €42,084 | €29,528 | **235%** |

## Break-even

| Scenario | Monthly net value | Break-even |
|---|---|---|
| Expected, market price | €2,315 − €166 = €2,149 | €6,592 / €2,149 ≈ **3.1 months** |
| Conservative, market price | €1,169 − €166 = €1,003 | ≈ **6.6 months** |
| Expected, introductory offer | €2,149 | under 1 month |

The investment pays back within the first year even in the conservative case. The biggest uncertainty is A2 (how many lost customers really come back via WhatsApp). The 4-week pilot measures it.

## Risk matrix

Likelihood (L) and impact (I) from 1 (low) to 5 (high). Score = L × I.

| # | Category | Risk | L | I | Score | Mitigation |
|---|---|---|---|---|---|---|
| 1 | Technical | The AI misreads an order (wrong item or quantity) | 3 | 4 | 12 | Summary with total sent to the customer for confirmation; kitchen approves every order; strict output schema; weekly review of 10 conversations in LangSmith |
| 2 | Ethical | The AI invents facts or promises (observed: invented delivery time) | 3 | 3 | 9 | The AI never writes replies; all replies are approved templates; waiting times come from the owner's settings |
| 3 | Regulatory (GDPR) | Personal data (phone numbers, addresses, sometimes health data such as allergies in free text) processed by US providers | 3 | 4 | 12 | Data processing agreements with Meta, OpenAI, Google; data minimisation; 30-day deletion; bot does not handle allergen questions in chat; EU hosting where possible |
| 4 | Regulatory (EU AI Act) | Customers are not told they are talking to an AI (Art. 50) | 2 | 3 | 6 | First message always states it is an automated AI assistant and how to reach a person |
| 5 | Operational | Staff ignore or forget to approve orders at peak time | 3 | 4 | 12 | Kitchen gets a clear WhatsApp message; customer told "the team will confirm"; pilot checks approval time; owner can switch on "very busy" mode |
| 6 | Operational | Dependency on Meta and OpenAI (price changes, outage, account blocked) | 2 | 4 | 8 | Phone stays open as backup; costs reviewed monthly; model can be swapped; on AI failure the bot apologises and gives the phone number |
| 7 | Technical | System down (n8n server, webhook) and messages get no answer | 2 | 4 | 8 | Uptime alert to the consultant; phone number in WhatsApp profile; status filter and error branch in the workflow |
| 8 | Business | Customers do not use WhatsApp ordering (low adoption) | 3 | 3 | 9 | Promote with a sign at the counter, flyer in delivery boxes and missed-call follow-up; pilot target of 20 orders decides go/no-go |
| 9 | Ethical | Older customers excluded or uncomfortable with a bot | 2 | 2 | 4 | Phone stays; "Mensch" always reaches a person; simple language |
