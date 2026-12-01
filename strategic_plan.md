# Strategic deployment and commercialisation plan

## Phases

| Phase | What happens | Who uses it | Ends when |
|---|---|---|---|
| **1. POC** (done) | n8n workflow: one message → AI extraction → total. LangSmith tracing found 3 failure types | Developer only | AI capability shown, costs measured |
| **2. MVP** (done for the demo) | Real WhatsApp (Meta test number) → n8n → menu and settings sheet → rule-based replies → kitchen approval on WhatsApp | Developer + test phones | End-to-end demo works, edge cases handled |
| **3. Discovery** | One baseline week at the real pizzeria: count missed calls (phone/router call list) and slow WhatsApp replies; agree menu, rules, approval process | Owner, staff | Real baseline replaces synthetic numbers |
| **4. Pilot** | 4 weeks on the pizzeria's real WhatsApp number; phone stays open; staff approve every order; weekly review | Real customers, staff | Greenlight KPIs met (see below) |
| **5. Full deployment** | Missed-call → WhatsApp follow-up, standard answers, privacy notice live, deletion job, staff training, handover document | Pizzeria | Runs without the developer for a month |
| **6. Scale** (optional) | Same package for other small restaurants in Siegen and NRW | 3–5 restaurants | Repeatable setup in about 2 days per client |

## Timeline and milestones

| Date | Milestone |
|---|---|
| 30 Nov 2026 | ✅ POC + Round 1 analysis (synthetic data, dashboard, LangSmith) |
| 4 Dec 2026 | ✅ MVP demo on real WhatsApp (test number) |
| Mid-Dec 2026 | First meeting with the owner: live demo, baseline week starts |
| Early Jan 2027 | Meta business verification, real number connected, privacy notice, Art. 28 contract |
| Jan 2027 (4 weeks) | Pilot, including 4 Friday and Saturday evenings |
| Early Feb 2027 | Go / no-go meeting with the owner (pilot KPIs) |
| Feb 2027 | Full deployment, training, handover |
| Mar–Jun 2027 | Scale: 3–5 restaurants |

## KPIs per phase

| Phase | KPI | Target |
|---|---|---|
| MVP | Test conversations handled correctly (incl. edge cases) | 100% of the scripted test set |
| MVP | Reply time | under 10 s |
| Discovery | Baseline measured | 1 full week, incl. Friday and Saturday |
| **Pilot → full deployment (greenlight)** | Orders via WhatsApp assistant | ≥ 20 in 4 weeks |
| | Orders extracted correctly without staff correction | ≥ 90% |
| | Orders reaching the kitchen without approval | 0 |
| | Missed calls on Fri/Sat evenings vs. baseline | at least 30% fewer |
| | Owner satisfaction | ≥ 4 / 5 |
| | Running cost per WhatsApp order | under €0.50 |
| Full deployment | Monthly recovered orders | tracked monthly; target ≥ 60 |
| | Complaints caused by the bot | 0 serious |
| Scale | Setup time per new restaurant | ≤ 2 days |

**If the pilot misses the targets:** analyse why (adoption, accuracy, staff process), adjust once for 2 more weeks, or stop. In that case the owner pays no setup fee (pilot promise).

## Go-to-market

| | |
|---|---|
| **Buyers** | Owners of small independent takeaway and delivery restaurants (pizzerias, Persian, Turkish, Italian, Asian), 5–30 staff, Siegen and NRW first. They answer the phone themselves and dislike platform commissions |
| **Channel** | Personal network and word of mouth (first client is an acquaintance); local restaurant community; Persian- and German-speaking business networks; local DEHOGA and IHK events; LinkedIn case study and website (roodabehseif.com); referrals from the first client |
| **Pricing** | Pilot: 4 weeks, no setup fee unless the targets are met. Standard package after pilot: setup €1,500–2,000 (reusing templates), support €99/month, WhatsApp and server costs passed through at cost. First reference client: €500 setup + €50/month |
| **Differentiator** | No commission per order (unlike platforms at 13–30%); uses WhatsApp, which customers already have; the owner approves every order; prices only from the owner's menu; GDPR and AI Act documentation included; local consultant who speaks German and Persian and comes to the shop |

## Stakeholder communication plan

| Stakeholder | What they need to know | How | When |
|---|---|---|---|
| Owner (Chleo) | Problem in numbers, how it works, cost, control, risks | Live demo on her phone, one-page proposal, weekly 15-minute pilot review | Before pilot, weekly during pilot, go/no-go meeting |
| Staff | How to approve or reject orders, what the bot never does, what to do when it is wrong | 30-minute training (AI literacy, Art. 4), one-page cheat sheet at the counter | Before pilot, refresher after week 1 |
| Drivers | Addresses come in the order message | Short briefing | Before pilot |
| Customers | They can now order on WhatsApp; it is an automated assistant; a person checks every order | Sign at the counter, flyer in delivery boxes, WhatsApp profile text, first bot message | Pilot start |
| Data protection | Processing, processors, retention, rights | Privacy notice, Art. 28 contract, this documentation | Before pilot |

## Commercialisation model

**Productised service:** one tested setup (workflow, sheet template, prompts, compliance documents) sold as a package to many small restaurants.

| Revenue stream | Price | Notes |
|---|---|---|
| Setup | €1,500–2,000 one-time | About 2 days per new client after the first one |
| Support and maintenance | €99/month | Updates, monitoring, menu changes on request, monthly report |
| Add-ons | €300–800 one-time | Missed-call follow-up, standard answers, pre-orders, multi-language |
| Pass-through | at cost | WhatsApp messages, server, AI usage |

With 5 restaurants on support, the recurring income is about €500/month, plus setups. Later option: a self-service version for restaurants outside the region.

## Staff training checklist (AI literacy, Art. 4)

- [ ] What the assistant does (reads orders) and does not do (prices, promises, complaints)
- [ ] How to approve ("OK 12345") or reject ("NEIN 12345") an order
- [ ] What to do when the order is wrong: reject, call the customer
- [ ] How to switch "very busy" and "closed" in the sheet
- [ ] What customers are told (AI disclosure, "Mensch" for a person)
- [ ] Privacy basics: no screenshots of customer data, delete on request
