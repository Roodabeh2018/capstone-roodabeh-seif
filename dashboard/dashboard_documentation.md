# Dashboard documentation

**Tableau Public link:**[https://public.tableau.com:9443/views/PizzeriaDashboard_17961165961110/PizzeriaDashboard?:language=en-US&:sid=&:redirect=auth&publish=yes&showOnboarding=true&:display_count=n&:origin=viz_share_link]**Workbook:** `dashboard/dashboard.twbx` (export from Tableau Public: File → Save As / download)
**Data:** `data/contact_attempts.csv` and `data/whatsapp_messages.csv` (synthetic, 4 weeks, 2–29 Nov 2026)

The dashboard is a communication layer for Chleo, the owner. It answers one question: **where and when does the pizzeria lose customers, and what does it cost?**

| Sheet | What it shows | Why it matters to Chleo | Key number |
|---|---|---|---|
| Lost revenue | Lost contacts × average order value | Puts a price on the problem | **€4,428 in 4 weeks** (196 × €22.59) |
| Contacts by hour | All contacts per hour, coloured by outcome | Shows that losses pile up at the busiest hours | 75% of lost contacts are between 18:00 and 20:59 |
| Lost contacts by weekday | Missed calls and unanswered WhatsApp messages per weekday | Shows the weekend is the weak spot | Friday 46 + Saturday 47 = 47% of all losses |
| Avg WhatsApp reply time (min) | Average minutes until a WhatsApp message is answered, by hour | Shows that customers wait longest exactly when they want to order | 17.7 min at 18:00–20:59 vs. 8.5 min at other hours |
| WhatsApp messages by type (synthetic) | Message sample by type | Shows most messages are orders or repeated questions, which can be automated | 10 orders + 13 standard questions out of 29 |

## How to read it

1. Start with the big number: about €4,400 lost in four weeks.
2. Then "Contacts by hour" and "Lost contacts by weekday" show **when**: Friday and Saturday evenings.
3. "Avg WhatsApp reply time" shows **why**: nobody has time to answer.
4. "Messages by type" shows **what could be automated**: mostly orders and standard questions.

## Notes

- All data is synthetic. The patterns are assumptions, written down in `data/generate_synthetic_data.py`.
- Lost revenue is revenue, not profit, and assumes every lost contact would have ordered. It is an upper bound.
- Colours: green = order placed, red = missed call, orange = lost after no reply, teal = question only.
