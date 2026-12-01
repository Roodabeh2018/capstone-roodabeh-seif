# POC documentation: Pizzeria Order Parser (n8n)

**Workflow export:** `poc/poc_workflow.json` (same workflow as `n8n/workflow.json` from Round 1)
**Screenshot:** `n8n/workflow_canvas.png`
**Demo recording:** _add link here (2–5 minutes, end to end)_

## Goal

Show, with one message, that AI can turn a customer's free-text order into a structured, correctly priced order, and show exactly where the AI is involved and where it is not.

## Tools

| Tool | Role |
|---|---|
| n8n (cloud) | Workflow automation, no-code/low-code |
| OpenAI `gpt-4o-mini` (via n8n OpenAI Chat Model) | Reads the message and extracts the order |
| n8n Structured Output Parser | Forces the AI answer into a fixed JSON shape |
| n8n Code node (JavaScript) | Calculates the total |
| LangSmith (Python script `langsmith/trace_orders.py`) | Shows input, output, tokens, cost and time of each AI call |

## Steps

```
Manual Trigger → Edit Fields (message) → Basic LLM Chain → Code (total)
                                            ├── OpenAI Chat Model
                                            └── Structured Output Parser
```

1. **Manual Trigger** starts the test.
2. **Edit Fields** holds one synthetic WhatsApp message: "Hallo, ich hätte gern 2x Margherita und 1x Cola zum Abholen um 19 Uhr."
3. **Basic LLM Chain** sends the message, the menu and the rules to the model.
4. **Structured Output Parser** checks that the answer has the fields `items`, `pickup_or_delivery`, `time`, `needs_clarification`, `reply_to_customer`.
5. **Code** calculates `total_eur` = sum of quantity × unit price.

**Result:** 2× Margherita (€8.50) + 1× Cola (€2.50), pickup at 19:00, total €19.50. Correct.

## AI capability shown

Natural-language understanding of informal, mixed-language customer messages (German and English): recognising menu items, quantities, pickup vs. delivery and time, and flagging unclear requests.

## Measured (LangSmith, one model call)

| Latency | Tokens | Model cost |
|---|---|---|
| 2.36 s | 353 (219 in, 134 out) | about $0.0001 |

## Limits vs. production

| POC | What production needs (built in the MVP, see `mvp/`) |
|---|---|
| Manual trigger, one message | Real WhatsApp trigger, many customers at the same time |
| No memory | Conversation state per customer (draft order, stage) |
| AI writes the customer reply | Fixed, approved reply templates; the AI only extracts |
| Prices returned by the AI | Prices only from the menu sheet |
| No checks for missing data | Rules: address for delivery, unknown items, confirmation step |
| No human approval | Kitchen approves every order via WhatsApp ("OK 12345") |
| No error handling | Status updates filtered, AI failure → apology with phone number |
| Synthetic menu in the prompt | Menu, prices, opening hours and busy mode edited by the owner in a sheet |
| No privacy measures | Data minimisation, 30-day deletion, transparency notice |

## How to reproduce

1. In n8n: **Workflows → Import from File** → `poc/poc_workflow.json`.
2. Open the **OpenAI Chat Model** node and connect your own OpenAI credential (`gpt-4o-mini`; turn off "Use Responses API" if your key returns "Forbidden").
3. Click **Execute workflow**.
4. Open the **Code in JavaScript** node: the output shows the order and `total_eur: 19.5`.
5. Optional, tracing: `pip install -r requirements.txt`, create `.env` from `.env.example`, run `python langsmith/trace_orders.py`, then open the project `pizzeria-order-parser` in LangSmith.
