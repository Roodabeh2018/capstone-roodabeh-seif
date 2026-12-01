# Round 1 decision: keep or change

_Add the trainer's feedback here when it arrives._

## Decision: keep the sector and use case

**Sector:** small pizzeria (gastronomy), 8 people.
**Use case for Round 2:** WhatsApp order assistant (use case 1), with standard answers (use case 2) if time allows.

## Why we keep it

- The problem is clear and measurable: lost contacts at peak hours, about €4,400 of lost revenue in 4 weeks in the synthetic data.
- The proof of concept already works: one message in, a correct, priced order out (n8n), with cost and time measured (LangSmith).
- The AI cost is tiny (about $0.0001 per call). The real cost and the real risks are clear and manageable.
- The monitoring already found three real failure types (invented promises, unstable output format, missing address), which gives Round 2 a concrete quality goal.

## What changes for Round 2

1. **Real WhatsApp connection** with Meta's test number instead of the manual trigger.
2. **Prices from the menu data**, not from the AI.
3. **Rule checks after the AI**: missing address, unknown item, no promises.
4. **Human in the loop**: every order shown to staff with an accept button.
5. **EU AI Act and GDPR documentation**: transparency notice ("you are chatting with an automated assistant"), data minimisation, deletion period, data processing agreements with Meta and OpenAI.
6. **Evaluation**: run all 10 synthetic orders and the tricky cases through LangSmith and report the error rate.
