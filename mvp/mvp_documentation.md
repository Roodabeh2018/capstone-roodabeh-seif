# MVP documentation: WhatsApp order assistant

A customer orders pizza on **real WhatsApp**. The AI reads the message; code takes prices from the owner's menu, checks what is missing and chooses the reply; the kitchen approves every order on WhatsApp.

**Try it:** the demo runs on a Meta WhatsApp test number. Only phone numbers registered in the Meta app (max. 5) can chat with it. See the demo recording: _add link_.

## Architecture

```
Customer (WhatsApp)
   │
   ▼
Meta WhatsApp Business Platform (Cloud API, test number)
   │ webhook
   ▼
n8n workflow "Pizzeria Sole – WhatsApp Order Bot"
   1. WhatsApp Trigger
   2. 01 Filter message ............ ignore status updates (sent/delivered/read)
   3. Get settings / Get menu / Get conversation (Google Sheets)
   4. 02 Prepare context ........... message + settings + menu + this customer's draft
   5. IF is kitchen?
      ├─ yes → 04 Kitchen command → Get order → 05 Customer update → update order status
      │        → WhatsApp: tell customer "accepted"/"rejected", confirm to kitchen
      └─ no  → Basic LLM Chain (OpenAI gpt-4o-mini + Structured Output Parser)
               → 03 Rules ........... prices from menu, total, missing info, reply template
               → Google Sheets: save conversation (stage, draft)
               → WhatsApp: reply to customer
               → IF order confirmed → Google Sheets: append order
               → IF kitchen to notify → WhatsApp: message to kitchen
   On AI error → WhatsApp: "Sorry, technical problem, please call …"
```

| Part | File |
|---|---|
| n8n workflow export | `mvp/whatsapp_order_bot.json` _(export from n8n)_ |
| Code nodes | `mvp/n8n_code/01_filter_message.js` … `05_customer_update.js` |
| AI prompt and output schema | `mvp/n8n_code/llm_prompt.txt`, `mvp/n8n_code/output_schema.json` |
| Google Sheet template | `mvp/Pizzeria_Sole_Bot.xlsx` (tabs: menu, settings, conversations, orders) |

## What the AI does and what code does

| Task | Who |
|---|---|
| Understand the customer's message (items, quantities, pickup/delivery, time, address, intent, language) | AI |
| Prices and total | Code, from the menu sheet only |
| Unknown items, missing address, confirmation step | Code |
| Every reply to the customer | Code, fixed templates (DE/EN) |
| Accepting the order | Kitchen staff |

## Features

- AI disclosure in the first message (EU AI Act Art. 50)
- German and English
- Multi-message orders with memory per customer (draft order and stage in the sheet)
- Summary with total and waiting time before confirming ("JA"/"YES")
- Delivery requires street and house number
- Items not on the menu are named and never priced
- Owner controls in the settings sheet: `is_open` (closed → bot says so and takes pre-orders), `busy_mode` (bot tells the longer waiting time), waiting times, opening hours, delivery area, menu items and prices, `available` per item
- "Mensch"/"human", complaints and order-status questions are forwarded to the kitchen's WhatsApp
- Kitchen approves with "OK 12345" or rejects with "NEIN 12345"; the customer is told automatically
- Allergen questions are not answered in chat (phone number instead)

## Error handling

| Situation | What happens |
|---|---|
| WhatsApp status updates (sent, delivered, read) | `01 Filter message` stops the run |
| Non-text messages (photo, voice note, location) | Stopped by the filter; planned: reply "please write your order as text" |
| AI call fails (timeout, quota, invalid key) | Error output of the LLM node → apology with the shop's phone number |
| AI returns an item not on the menu | Moved to unknown items; customer is told it is not on the menu |
| AI returns an invalid pickup/delivery value | Treated as missing; bot asks |
| Customer says "yes" before the order is complete | Bot says what is still missing |
| New customer without a conversation row | "Get conversation" set to always output data; treated as new |
| Broken draft in the sheet | Ignored; a new draft starts |
| Kitchen writes something else than "OK/NEIN + number" | Kitchen gets a short hint |
| Order number not found | Kitchen is told |
| Very long message | Cut to 500 characters |

## How to run it

**Accounts:** Meta developer account with a WhatsApp app and test number; n8n (cloud or self-hosted with a public URL); Google account; OpenAI API key.

1. Upload `Pizzeria_Sole_Bot.xlsx` to Google Drive and open it as a Google Sheet. In `settings`, set `kitchen_whatsapp` to the kitchen's number (digits only, with country code).
2. In Meta: add your own phone and the kitchen phone as test recipients.
3. In n8n, create credentials: **WhatsApp OAuth API** (App ID + App Secret, for the trigger), **WhatsApp API** (access token + Business Account ID, for sending), **Google Sheets OAuth2**, **OpenAI**.
4. Import `mvp/whatsapp_order_bot.json` (or build it with the node list above and paste the code files into the Code nodes).
5. Activate the workflow. The WhatsApp Trigger registers its webhook with Meta.
6. The kitchen phone sends any message to the test number once (this opens WhatsApp's 24-hour window so the bot may write to the kitchen).
7. Write "Hallo" to the test number from your phone.

## Test conversations

| # | Customer writes | Expected |
|---|---|---|
| 1 | "Hallo" | AI disclosure + menu |
| 2 | "2 Margherita und eine Cola, liefern bitte" | Asks for the address |
| 3 | "Hauptstraße 12, um 19 Uhr" | Summary, total €19,50, waiting time, asks for "JA" |
| 4 | "ja" | Order number; kitchen gets the order |
| 5 | Kitchen: "OK 12345" | Customer gets "accepted" |
| 6 | "Habt ihr Sushi?" | Not on the menu, shows menu |
| 7 | "Are you open on Monday?" | Opening hours in English |
| 8 | "Die Pizza war kalt" | Handed to staff; kitchen notified |
| 9 | Owner sets `busy_mode` TRUE, customer orders | Summary shows the longer waiting time |
| 10 | Owner sets `is_open` FALSE | Closed message, order taken as pre-order |
| 11 | "Ist da Gluten drin?" | No allergen advice; phone number |

## Limits

- Test number: only 5 registered phones; real launch needs Meta business verification and a real number.
- The bot may only message the kitchen within 24 hours of the kitchen's last message; production needs an approved utility template for kitchen notifications.
- No payment, no menu images, no voice notes.
- Google Sheets is fine for one small shop; a database would be better for many restaurants.
- Order numbers are short (5 digits) and may repeat after many orders.

## Repository

See the root `README.md`. Python parts (`langsmith/trace_orders.py`) use `requirements.txt` and `.env.example`; the n8n workflow keeps its credentials inside n8n, never in the repository.
