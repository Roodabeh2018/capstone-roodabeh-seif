# Sector research: a small pizzeria in Germany

## The client

| | |
|---|---|
| Company | Pizzeria Sole (invented), Siegen, NRW |
| Sector | Gastronomy: pizzeria with pickup, delivery and a few tables |
| Size | Small: about 8 people (owner, 2 pizza makers, 2 drivers, 3 part-time service staff) |
| Decision maker | Chleo, owner. Says AI is "a black box" she does not trust |
| Current order channels | Phone (main), WhatsApp answered by hand, walk-in, some orders via Lieferando |

### Why the size matters

A business of this size has no IT team, a small budget and staff who are busy cooking and delivering during peak hours. Any solution has to:

- run without anyone maintaining servers on site,
- cost little per month,
- use tools customers already have (no new app to install),
- keep a person in control of every order.

"AI for gastronomy" is too vague. "An AI order assistant on WhatsApp for an 8-person pizzeria in Siegen" is something we can build and measure.

## The problem, found through research

**1. Ordering platforms are expensive.** Depending on the delivery model, platform orders cost restaurants 13 to 30 percent commission. Lieferando charges 13 percent when the restaurant delivers itself and 30 percent when a Lieferando driver delivers ([Tageskarte, 2026](https://www.tageskarte.io/gastronomie/detail/weg-von-30-provision-so-bauen-restaurants-2026-ihren-eigenen-online-bestellkanal-auf.html); [Meininger / DEHOGA](https://www.meininger.de/gastronomie/management/delivery-spezial-das-raet-der-dehoga)). Every order the pizzeria takes directly keeps that commission in the business.

**2. Customers are already on WhatsApp.** Around 83 percent of people who know WhatsApp in Germany use it regularly ([Statista Consumer Insights](https://de.statista.com/infografik/amp/34411/anteil-der-befragten-die-diese-messenger-kennen-und-nutzen)). A WhatsApp order channel needs no new app and no website visit.

**3. The phone does not scale at peak times.** Germans still prefer to call restaurants: more than half of guests reserve tables by phone ([Bitkom via Hogapage](https://www.hogapage.de/nachrichten/netzwelt/web/studie-deutsche-vermeiden-tischreservierungen-per-internet/)). In a small pizzeria, the person who answers the phone is often the person making the pizza. Several vendors now sell AI phone assistants for restaurants specifically to catch missed calls during rush hours ([fonio](https://www.fonio.ai/de/ki-telefonassistenten/ki-telefonassistent-restaurants-gastronomie), [CloudTalk](https://www.cloudtalk.io/de/telefonanlage-fur-restaurant/)), which shows the problem is real and recognised.

**4. Labour is getting more expensive.** The statutory minimum wage rose to €13.90 per hour on 1 January 2026 and will rise to €14.60 on 1 January 2027 ([Bundesregierung](https://www.bundesregierung.de/breg-de/aktuelles/mindestlohn-2026-2364720)). Time spent taking orders by phone is a growing cost.

### The problem in our (synthetic) data

| Number | Value | Source |
|---|---|---|
| Contacts in 4 weeks (phone, WhatsApp, walk-in) | 1,629 | synthetic dataset |
| Phone calls not answered | 172 of 901 (19.1%) | synthetic dataset |
| WhatsApp customers lost after a slow reply | 24 | synthetic dataset |
| Share of lost contacts between 18:00 and 20:59 | 75% | synthetic dataset |
| Share of lost contacts on Friday and Saturday | 47% | synthetic dataset |
| Average WhatsApp reply time, 18:00–20:59 vs. other hours | 17.7 min vs. 8.5 min | synthetic dataset |
| Average order value | €22.59 | synthetic dataset |
| Estimated lost revenue in 4 weeks | €4,428 (196 lost contacts × €22.59) | synthetic dataset, estimate |

The rates in the dataset (for example, about 28% of calls missed at peak times and 7% off-peak) are **our assumptions**, not measured values from a real pizzeria. They are chosen to be plausible and are written down in `data/generate_synthetic_data.py`, so anyone can change them.

## The data

**Rule followed: public or synthetic data only. No real company data, no real personal data.**

No public dataset exists that records a small restaurant's phone calls, WhatsApp messages and lost orders. So we generated synthetic data and labelled every row `synthetic = yes`.

| File | Rows | What it is |
|---|---|---|
| `data/contact_attempts.csv` | 1,629 | Every customer contact over 4 weeks (2–29 Nov 2026): date, hour, channel, outcome (order placed, missed call, lost after no reply, question only), WhatsApp reply time, order value, order error |
| `data/whatsapp_messages.csv` | 29 | Realistic customer messages in German and English, labelled by type (order, opening hours, delivery area, menu question, order status, complaint, change order) |
| `data/menu.csv` | 14 | The pizzeria's menu with prices |
| `data/generate_synthetic_data.py` | – | The script that creates the data, with all assumptions visible |

**Why it fits:** it has exactly the fields a pizzeria could record with a simple call log and its WhatsApp history; it is big enough to show patterns by hour and weekday; it contains no names, phone numbers or addresses; and it is ours to use.

**What it cannot show:** real customer behaviour. The first step with a real client is to log one real week of calls and messages and replace these assumptions.
