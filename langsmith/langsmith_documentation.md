# LangSmith monitoring sample

**Goal:** show Chleo that the AI is not a black box. For every call we can see what went in, what came out, how long it took and what it cost.

**Script:** `langsmith/trace_orders.py`
**Dataset:** the first 3 synthetic orders in `data/whatsapp_messages.csv` (M001–M003)
**Model:** `gpt-4o-mini`
**LangSmith project:** `pizzeria-order-parser`
**Screenshots:**

![Trace list](screenshots/trace_list.png)

![Cost breakdown of one trace](screenshots/trace_cost.png)

## Measured numbers (one trace, M001)

| Metric | Value |
|---|---|
| Input tokens | 219 |
| Output tokens | 134 |
| Total tokens | 353 |
| Cost | about $0.0001 per order |
| Time | 2.36 seconds |

Check: 219 × $0.15/1M + 134 × $0.60/1M = $0.000113, which matches the published gpt-4o-mini price of $0.15 per 1M input tokens and $0.60 per 1M output tokens ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)).

## What the traces revealed

| Message | What went wrong | Why it matters | Fix |
|---|---|---|---|
| M002 (first run) | The reply promised "delivery in 30–45 minutes", which the AI was never told | The AI invents facts and makes promises for the business | Prompt rule: never promise times, discounts or anything not given |
| M002 (second run) | `needs_clarification` was a sentence, not true/false | Other systems cannot read the output reliably | Strict output schema (as in n8n's Structured Output Parser) |
| M003 | Delivery order without address, still "confirmed" | Pizza that cannot be delivered | Rule check after the AI: no address → ask for it |

These are exactly the kind of problems monitoring is for: without traces, we would not have seen them before a real customer did.

## How to run

```
pip install -r requirements.txt
# create .env from .env.example and add your keys
python langsmith/trace_orders.py
```

Then open LangSmith → Tracing → `pizzeria-order-parser`.
