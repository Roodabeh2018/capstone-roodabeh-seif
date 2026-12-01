# Timeline estimate

| Phase | Duration | What happens | Done when |
|---|---|---|---|
| 0. Discovery | 1 week | Log one real week of calls and WhatsApp messages; agree on menu data, rules and who checks orders | Real numbers replace the synthetic assumptions |
| 1. Prototype | 2 weeks | WhatsApp test number → n8n order flow → AI extraction → price and rule checks → order to kitchen tablet | 30 test orders pass end to end, including tricky ones (missing address, item not on menu) |
| 2. Pilot | 4 weeks | Real WhatsApp number, bot live for WhatsApp customers only; staff accept every order by hand; weekly review of 10 conversations in LangSmith | 4 full weekends covered; error rate and recovered orders measured |
| 3. Rollout | 1 week | Missed-call → WhatsApp follow-up (use case 3), standard answers (use case 2), staff training, handover document | Owner can update menu and opening hours without help |
| 4. Run | ongoing | Monthly check of costs, errors and a sample of conversations | – |

**Total: about 8 weeks** from first meeting to full use, of which about 8 working days are build effort (see `cost_analysis.md`).

## Assumptions

- The pilot is 4 weeks instead of 8 because a small pizzeria has few processes and every weekend is a full test.
- The owner gives about 1 hour per week for questions and the weekly review.
- The phone stays open the whole time; nothing is switched off.
- Meta approves the WhatsApp Business account and message templates without delay. If not, phase 1 can take an extra week.
