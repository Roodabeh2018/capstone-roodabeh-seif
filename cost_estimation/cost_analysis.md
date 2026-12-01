# Cost analysis: WhatsApp order assistant

Rough numbers, with every assumption visible. "Month" = the 4 weeks of the synthetic dataset. Prices checked 30 November 2026.

## Assumptions

| # | Assumption | Value | Where it comes from |
|---|---|---|---|
| A1 | WhatsApp contacts per month | 483 | synthetic dataset |
| A2 | Phone contacts that move to WhatsApp once the bot exists | 40% of 901 = 360 | estimate |
| A3 | Conversations handled by the bot | 843 (A1 + A2) | calculated |
| A4 | Bot replies (and AI calls) per conversation | 4 | estimate, from the test flow |
| A5 | Lost contacts the bot recovers | 70% of 196 = 137 | estimate |
| A6 | Average order value | €22.59 | synthetic dataset |
| A7 | Gross margin after food and packaging | 65% | estimate (food cost about 35%) |
| A8 | Time per phone order | 3 minutes | estimate, to be timed in a real shop |
| A9 | Staff cost per hour | €16.82 = €13.90 minimum wage × 1.21 employer costs | [Bundesregierung](https://www.bundesregierung.de/breg-de/aktuelles/mindestlohn-2026-2364720); 21% employer share is an estimate |
| A10 | Build effort | 8 days | own estimate after building the POC (see below) |

## 1. Build cost (people's time)

| | |
|---|---|
| Effort | 8 days: WhatsApp connection 1, order flow and rules 2, kitchen notification 1, testing with staff 2, documentation and training 1, buffer 1 |
| Market rate | €103/hour average freelancer rate in the DACH region ([Freelancer-Kompass 2026](https://www.freelancermap.de/freelancer-kompass/einkommen)) → €824/day |
| Market price | 8 × €824 = **€6,592** |
| Introductory offer to this client | **€500** setup + €50/month support (see the proposal). A deliberate first-client discount in exchange for a reference and permission to use the project in a portfolio |

For comparison, one senior n8n and AI automation freelancer in Hamburg lists €920/day on Malt ([Malt profile](https://www.malt.de/profile/juliankaiser2)).

## 2. AI cost

| | |
|---|---|
| Measured cost per AI call | $0.000113 (353 tokens, LangSmith trace, `gpt-4o-mini`) |
| Calls per month | 843 × 4 = 3,372 |
| **AI cost per month** | **about $0.38** |

## 3. Tool cost per month

| Tool | Cost | Source |
|---|---|---|
| WhatsApp Business Platform | 3,372 bot replies − 1,000 free per month = 2,372 × €0.0456 = **€108.16** | Since 1 Oct 2026 Meta charges service messages: first 1,000 per number per month free, then the utility rate; Germany €0.0456 ([meetergo](https://help.meetergo.com/en/integrations/automation/whatsapp-pricing), [Meta pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)) |
| n8n | **about €7** self-hosted on a small server | Community Edition is free to self-host; a small server costs about $5–7/month ([nocode.mba](https://www.nocode.mba/articles/n8n-pricing)). n8n Cloud Starter (€24/month, 2,500 executions) would be too small, because every customer message is one execution ([n8n pricing](https://n8n.io/pricing/)) |
| OpenAI | about €0.50 | see section 2 (rounded up) |
| LangSmith | €0 for this POC (free developer account) | check plan limits before production |
| **Total technical running cost** | **about €116/month** | |
| + support (introductory offer) | €50/month | |
| **Total for the pizzeria** | **about €166/month** | |

WhatsApp messages, not the AI, are the biggest running cost. Fewer, better bot replies (for example one summary message instead of several questions) lower the cost directly.

## 4. Value per month

| | Calculation | Value |
|---|---|---|
| Recovered orders | 137 × €22.59 = €3,095 revenue × 65% margin | **€2,012** |
| Staff time saved | 360 phone orders × 3 min = 18 h × €16.82 | **€303** |
| **Total value** | | **about €2,315/month** |

Not counted: fewer wrong orders, fewer interruptions in the kitchen, and commission avoided if customers order directly instead of via Lieferando (13% when the pizzeria delivers itself; [Tageskarte](https://www.tageskarte.io/gastronomie/detail/weg-von-30-provision-so-bauen-restaurants-2026-ihren-eigenen-online-bestellkanal-auf.html)).

## Payback

| Scenario | Upfront | Net value per month (€2,315 − €166) | Payback |
|---|---|---|---|
| Introductory offer | €500 | €2,149 | under 1 month |
| Market price | €6,592 | €2,149 | about 3 months |

**Biggest uncertainty:** A5 and A7. If the bot recovers only 30% of lost contacts instead of 70%, the value drops to about €1,170/month and payback at market price moves to about 6.6 months. The pilot (see `timeline_estimate.md`) is there to measure these numbers for real.
