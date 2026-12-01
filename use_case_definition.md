# Use case definition: WhatsApp order assistant for a small pizzeria

## Business problem

At peak hours, Pizzeria Sole cannot answer every customer. The person who answers the phone is often the person making the pizza, and WhatsApp messages wait. In the 4-week synthetic dataset (see `data/`), 196 contacts were lost: 172 unanswered calls (19% of all calls) and 24 WhatsApp customers who gave up after a slow reply. That is about €4,400 of lost revenue in 4 weeks, 75% of it between 18:00 and 21:00 and 47% on Fridays and Saturdays. Ordering platforms are an alternative, but they cost 13–30% commission per order.

## Company profile

| | |
|---|---|
| Company | Pizzeria Sole (invented), Siegen, NRW, Germany |
| Industry | Gastronomy: pizzeria with pickup, delivery and a few tables |
| Size | Small: about 8 people (owner, 2 pizza makers, 2 drivers, 3 part-time service staff) |
| Current state | Orders by phone (main channel), WhatsApp answered by hand, walk-in, some orders via Lieferando. No IT staff, no ordering software of its own |
| Decision maker | Chleo, owner. Sees AI as "a black box" and does not trust it yet |

## Proposed AI solution and system type

An AI order assistant on the pizzeria's **real WhatsApp number**. Customers keep using the app they already have.

- **What the AI does:** reads the customer's free-text message and extracts the order (items, quantities, pickup or delivery, time, address) and the customer's intent (order, confirm, question, complaint).
- **What the AI does not do:** it never sets prices, never calculates totals, never writes the replies and never decides anything. Prices come from the shop's own menu sheet, totals and checks from code, and every reply is a fixed, approved template.
- **Human in the loop:** every confirmed order is sent to the kitchen's WhatsApp and only goes into production after staff reply "OK". Complaints and "I want to talk to a person" go straight to staff.

**System type:** conversational assistant with AI-based information extraction and rule-based decisions; human approval before any action that matters (decision support, not autonomous). Built in n8n with an OpenAI model, the WhatsApp Business Platform and a Google Sheet as menu, settings and order store.

## Key stakeholders and interests

| Stakeholder | Interest | What the system gives them |
|---|---|---|
| Chleo (owner) | More orders, low cost, control, no risk to reputation | Fewer lost customers, fixed monthly cost, switches for open/closed and "very busy", approval of every order |
| Pizza makers and service staff | Less interruption during the rush | Orders arrive complete and in writing; no phone calls with flour on their hands |
| Drivers | Correct addresses | The bot asks for street and house number before confirming a delivery |
| Customers | Fast, easy ordering, honest information | Instant reply on WhatsApp, total price before confirming, real waiting time, always a way to reach a person |
| Data subjects (customers) | Privacy | Only data needed for the order, deleted after 30 days (see `compliance/gdpr_documentation.md`) |
| Roodabeh (consultant) | A working reference project, recurring support income | Monthly support contract, reusable package for other restaurants |

## Success criteria (measured in the 4-week pilot)

| # | Criterion | Target |
|---|---|---|
| 1 | Orders received through the WhatsApp assistant | at least 20 in 4 weeks |
| 2 | Orders extracted correctly (no correction needed by staff) | at least 90% |
| 3 | Orders that reach the kitchen without staff approval | 0 |
| 4 | Unanswered phone calls on Friday and Saturday evenings | at least 30% fewer than in the baseline week |
| 5 | Bot reply time | under 10 seconds for 95% of messages |
| 6 | Owner satisfaction | at least 4 out of 5 |

## Out of scope

- Payments in the chat (payment stays at the door or counter)
- AI decisions about complaints, refunds or discounts (always a person)
- Allergen or ingredient advice from the AI (the bot refers to the phone)
- Delivery time promises beyond the owner's fixed waiting time settings
- Marketing messages, newsletters or any message the customer did not start
- Replacing the phone line or Lieferando (the bot is an extra channel)
- Taking orders for other businesses

## How this evolved from Round 1

| Round 1 | Round 2 | Why |
|---|---|---|
| Manual n8n trigger with one synthetic message | Real WhatsApp messages through the Meta WhatsApp Business Platform (test number) | Customers really use WhatsApp; a separate web app would not be used |
| The AI wrote the reply to the customer | Replies are fixed templates chosen by code | LangSmith traces showed the AI inventing a delivery time ("30–45 minutes") |
| The AI returned prices | Prices only from the menu sheet | The AI must never be the source of a price |
| Delivery orders could be confirmed without an address | Code checks for missing address before the summary | Trace M003 confirmed a delivery without an address |
| Output format not enforced | Strict output schema | A true/false field came back as a sentence |
| One message, no memory | Conversation state per customer (draft order, stage) | Real orders take several messages |
| No owner controls | Settings sheet: open/closed, "very busy" waiting time, menu and prices | The owner keeps control without calling the consultant |

Sector and use case stayed the same as in Round 1 (`feedback/round1_decision.md`).
