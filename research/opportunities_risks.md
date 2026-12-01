# Opportunities and risks

Where AI can help Pizzeria Sole, and where it could hurt. Three of the risks below were **observed in our own proof of concept** (see `langsmith/`), not just imagined.

| Opportunity | Risk | How we reduce the risk |
|---|---|---|
| Take orders on WhatsApp 24/7, also during the Friday evening rush | The AI misreads an order (wrong pizza, wrong quantity) | The AI only extracts the order. A summary is sent back to the customer to confirm, and staff see every order before it goes to the kitchen |
| Fewer lost customers: no missed calls, no 20-minute wait for a reply | The AI promises things the pizzeria never said. **Observed:** for message M002 the AI told the customer delivery takes "30–45 minutes", which we never gave it | Strict prompt rules: no delivery times, no discounts, no promises. Fixed texts (opening hours, delivery area) come from the menu data, not from the AI |
| Orders arrive complete and structured | The AI confirms an incomplete order. **Observed:** M003 was a delivery order without an address and the AI still replied "confirmed" | A rule check after the AI: a delivery order without an address is never confirmed; the bot asks for it |
| Correct prices every time | The AI calculates wrong totals or invents prices | The AI never calculates the total. Prices come from the menu and a code node computes the total |
| Predictable output that other systems can read | The AI's output format changes. **Observed:** `needs_clarification` came back as a sentence instead of true/false | Use a strict output schema (n8n Structured Output Parser) and reject anything that does not match |
| Staff spend more time cooking, less on the phone | Staff stop checking the AI's work | Every order shown on the kitchen tablet with an "accept" button; weekly spot check of 10 conversations |
| Less dependence on Lieferando's 13–30% commission | Customer data (phone numbers, addresses) is personal data under GDPR | Data processing agreements with Meta and OpenAI, data minimisation, orders deleted after a fixed period (see Round 2) |
| Easy for customers: no new app | Older customers may not like chatting with a bot | Phone stays open as before. The bot says clearly that it is an automated assistant and offers "talk to a person" |
| Low running cost | Dependence on Meta and OpenAI prices and terms. Meta started charging for service messages on 1 October 2026 | Costs monitored monthly; the AI model can be swapped; the order flow works without AI if needed (buttons instead of free text) |

## What we avoid on purpose

- **No payments in the chat.** Payment stays at the door or counter.
- **No AI decisions about complaints or refunds.** These always go to a person.
- **No allergen answers made up by the AI.** Allergen information only from the official menu data, otherwise "please call us".
