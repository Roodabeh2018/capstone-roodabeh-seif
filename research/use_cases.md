# Use cases

Three use cases that fit a small pizzeria: small investment, no new app for customers, no on-site IT, and a person stays in control.

## 1. WhatsApp order assistant (chosen for the proof of concept)

**Input:** a customer's free-text WhatsApp message, e.g. "2x Margherita und 1x Cola zum Abholen um 19 Uhr".
**AI does:** extracts items, quantities, pickup or delivery, time, and whether something is unclear. Drafts a short reply in the customer's language.
**System does:** looks up prices, calculates the total, checks rules (e.g. delivery needs an address), sends the summary to the customer to confirm.
**Person does:** sees the confirmed order on the kitchen tablet and accepts it.

**Why it fits:** attacks the biggest loss in the data (196 lost contacts, about €4,400 in 4 weeks), uses WhatsApp, which most customers already have, and the AI cost per order is a fraction of a cent.

## 2. Answers to repeated questions

**Input:** questions like "Are you open on Monday?", "Do you deliver to Weidenau?", "Is there a vegan pizza?"
**AI does:** recognises the type of question.
**System does:** answers from fixed, approved texts (opening hours, delivery area, menu). The AI does not write the facts itself.

**Why it fits:** in the synthetic message sample, 13 of 29 messages (45%) are questions with standard answers (menu, opening hours, delivery area). Each one currently interrupts someone in the kitchen.

## 3. Missed call → WhatsApp follow-up

**Input:** a missed call on the pizzeria's number.
**System does:** sends an approved WhatsApp message: "Sorry we missed your call! You can order here on WhatsApp."
**AI does:** nothing until the customer replies; then use case 1 takes over.

**Why it fits:** 172 of the 196 lost contacts were missed calls. This turns many of them into WhatsApp orders. It needs a phone system that reports missed calls, so it is a later step.

## Why these fit a small business

- Monthly running costs stay low (see `cost_estimation/`).
- No change for customers who prefer to call.
- Nothing is sent to the kitchen or charged without a person seeing it.
- The use cases build on each other: 1 first, then 2 and 3 reuse the same WhatsApp connection.
