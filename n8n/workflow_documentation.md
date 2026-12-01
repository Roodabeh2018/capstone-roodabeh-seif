# n8n proof of concept: Pizzeria Order Parser

**Use case:** WhatsApp order assistant (use case 1).
**Goal:** show that one customer message can be turned into a structured, priced order, and where exactly the AI is involved.
**File:** `n8n/workflow.json` (exported from n8n: workflow menu → Download)

## The flow

![n8n workflow](workflow_canvas.png)

```
Manual Trigger → Edit Fields (message) → Basic LLM Chain → Code (total)
                                             ├── OpenAI Chat Model (gpt-4o-mini)
                                             └── Structured Output Parser
```

| # | Node | What it does | AI? |
|---|---|---|---|
| 1 | When clicking "Execute workflow" | Starts the test by hand. In production this becomes the WhatsApp trigger (incoming message) | No |
| 2 | Edit Fields | Holds one synthetic customer message: "Hallo, ich hätte gern 2x Margherita und 1x Cola zum Abholen um 19 Uhr." | No |
| 3 | Basic LLM Chain | Sends the message plus the menu and rules to the language model and asks it to extract the order | **Yes** |
| 3a | OpenAI Chat Model | The model doing the reading: `gpt-4o-mini` | **Yes** |
| 3b | Structured Output Parser | Forces the answer into a fixed JSON shape: items, pickup_or_delivery, time, needs_clarification, reply_to_customer | No |
| 4 | Code in JavaScript | Calculates the total from quantity × unit price. **The AI never does the maths.** | No |

## Prompt rules

- Only use items from the menu. Never invent items or prices.
- If something is unclear or not on the menu, set `needs_clarification` to true.
- `pickup_or_delivery` must be exactly "pickup" or "delivery".
- Write `reply_to_customer` in the customer's language, short and friendly.

## Result of the test run

Input: "Hallo, ich hätte gern 2x Margherita und 1x Cola zum Abholen um 19 Uhr."

```json
{
  "items": [
    {"name": "Margherita", "quantity": 2, "unit_price_eur": 8.5},
    {"name": "Cola", "quantity": 1, "unit_price_eur": 2.5}
  ],
  "pickup_or_delivery": "pickup",
  "time": "19:00",
  "needs_clarification": false,
  "reply_to_customer": "Vielen Dank! Ihre Bestellung ist für 19 Uhr bereit.",
  "total_eur": 19.5
}
```

Correct items, correct total (2 × €8.50 + €2.50 = €19.50).

## What this shows Chleo

The AI does **one** job: it reads the customer's words. Everything that must be exact (prices, totals, rules) is done by normal code that always gives the same result. Nothing reaches the kitchen without a person seeing it.

## Next steps (Round 2)

- Replace the manual trigger with the WhatsApp Business Cloud trigger (Meta test number).
- Read prices from `menu.csv` instead of trusting the AI's `unit_price_eur`.
- Add a rule node: delivery without address → ask for the address.
- Send the confirmed order to the kitchen (tablet / group chat).
