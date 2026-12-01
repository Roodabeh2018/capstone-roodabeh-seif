# GDPR documentation: WhatsApp order assistant

**Controller:** Pizzeria Sole (the owner decides why and how customer data is used).
**Processors:** the consultant (operates and maintains the system), Meta (WhatsApp Business Platform), OpenAI (AI model API), Google (Sheets), LangChain (LangSmith monitoring), the server host for n8n.
**Principle:** collect only what is needed to make and deliver the order, keep it for as short a time as possible.

During development and the demo only synthetic data and the developer's own test phone numbers are used.

## 1. Data flow map

```
Customer's WhatsApp
      │  message text, phone number, WhatsApp profile name
      ▼
Meta WhatsApp Business Platform (Cloud API)        [processor]
      │  webhook
      ▼
n8n workflow (EU server)                            [processor: consultant / host]
      │                       │                         │
      │ message text +        │ phone, stage,           │ test runs only:
      │ current draft order   │ draft order, orders     │ message text, no phone
      ▼                       ▼                         ▼
OpenAI API              Google Sheet               LangSmith
(extracts order)        (menu, settings,           (evaluation and quality
[processor]             conversations, orders)     checks, 14-day retention)
                        [processor]                [processor]

n8n itself keeps an execution log of each run (incl. message data): set to 14 days.
      │
      ▼
n8n → Meta → Kitchen WhatsApp (staff): order summary, customer phone, address
      │
      ▼
n8n → Meta → Customer: fixed reply templates
```

**Data not collected:** name (except what WhatsApp shows), email, payment data, date of birth, location data. The profile name sent by WhatsApp is not stored.

## 2. Record of processing activities (Art. 30)

| Activity | Purpose | Personal data | Data subjects | Legal basis | Retention | Recipients |
|---|---|---|---|---|---|---|
| Order taking via WhatsApp | Receive, clarify and confirm food orders | Phone number, message text, items, pickup/delivery, time, delivery address | Customers | Art. 6(1)(b): steps at the customer's request to enter a contract, and performance of the contract | Conversation state: overwritten with each order, deleted after 30 days of inactivity. Orders: 30 days | Meta, OpenAI, Google, n8n host, kitchen staff |
| Kitchen approval | Staff check and accept each order | Order details, customer phone, address | Customers, staff | Art. 6(1)(b) | 30 days | Kitchen staff via WhatsApp (Meta) |
| Handover to staff | Complaints and "talk to a person" requests | Phone number, message text | Customers | Art. 6(1)(b); Art. 6(1)(f) for complaints (legitimate interest in handling them) | Until resolved, max. 30 days | Staff via WhatsApp |
| Quality monitoring | Find and fix AI errors | n8n execution log (all workflow data); LangSmith traces of test runs (message text, extracted order, no phone number) | Customers | Art. 6(1)(f): legitimate interest in a correct service; balanced by pseudonymisation and short retention | 14 days | n8n host; LangChain (LangSmith) |
| Delivery | Bring the food to the customer | Address, phone number | Customers | Art. 6(1)(b) | Same as orders | Drivers (staff) |

Bookkeeping and tax records (invoices, cash register) are kept in the pizzeria's existing systems under the legal retention periods. The assistant does not store them.

## 3. Short DPIA for the highest-risk processing

**Processing chosen:** sending free-text customer messages to an AI model provider (OpenAI), which may involve a transfer outside the EU.

**Why it is the highest risk:** free text is unpredictable. Customers may write things we did not ask for, including special category data under Art. 9 (for example "no cheese, I have a lactose intolerance"). The AI provider is outside the EU.

**Is a full DPIA mandatory?** Probably not: small scale, no profiling, no systematic monitoring, no decisions with legal effects. We do this short assessment as good practice and because new AI technology is involved.

| Risk to customers | Likelihood | Severity | Measure | Remaining risk |
|---|---|---|---|---|
| Health data (allergies, intolerances) in messages sent to the AI provider | Medium | Medium | Bot does not handle allergen questions and refers to the phone; privacy notice asks not to share health data in chat; no long-term storage; OpenAI API data not used for training by default | Low |
| Transfer to the US (OpenAI, Google, Meta, LangChain) | High (transfer happens) | Medium | Data processing agreements; EU–US Data Privacy Framework where the provider is certified, otherwise Standard Contractual Clauses; EU data residency options where offered; minimised data (OpenAI receives message text and draft order, not the phone number) | Low–medium |
| Wrong order due to AI error | Medium | Low | Customer confirms the summary; staff approve; prices from menu | Low |
| Unauthorised access to the Google Sheet with phone numbers and addresses | Low | Medium | Sheet shared only with owner and consultant; 2-factor authentication; credentials only in n8n; 30-day deletion | Low |
| Data kept longer than needed | Medium | Low | Retention set to 30 days; monthly deletion (automated job in production) | Low |
| Customer not aware of AI or data use | Low | Medium | First message discloses the AI and links the privacy notice | Low |

**Conclusion:** with the measures above, the remaining risk is acceptable. Re-assess if the system starts storing order history for marketing, profiling or loyalty features.

## 4. Data subject rights

| Right | How the customer uses it | How we handle it |
|---|---|---|
| Information (Art. 13) | First message links the privacy notice; the notice is also on the WhatsApp business profile | Notice explains purposes, legal bases, recipients, transfers, retention, rights |
| Access (Art. 15) | Ask by WhatsApp, phone or email | Owner exports the customer's rows from the sheet within 1 month |
| Rectification (Art. 16) | Correct address or order in the chat, or ask staff | Updated in the sheet |
| Erasure (Art. 17) | Ask staff by chat ("Mensch"), phone or email | Owner deletes the rows in conversations and orders; n8n logs and LangSmith traces expire after 14 days. Planned: a "LÖSCHEN" chat command |
| Objection (Art. 21) | Ask staff | Monitoring use stops for that customer |
| No solely automated decisions (Art. 22) | – | Not applicable: no decision with legal or similarly significant effect; staff approve every order |

## 5. Third parties and cross-border transfers

| Party | Role | What they get | Location / transfer | Safeguard |
|---|---|---|---|---|
| Meta (WhatsApp Business Platform) | Processor for business messaging | Messages, phone numbers | EU entity (Meta Platforms Ireland); transfers to the US possible | WhatsApp Business data processing terms; Data Privacy Framework / SCCs |
| OpenAI (API) | Processor | Message text and draft order (no phone number) | US; EU data residency available for API projects | OpenAI DPA with SCCs; API data not used for training by default |
| Google (Sheets) | Processor | Menu, settings, phone numbers, orders, addresses | Global infrastructure | Google Workspace / Cloud data processing terms; Data Privacy Framework |
| LangChain (LangSmith) | Processor | Message text and extracted order, pseudonymised | US or EU region | DPA; use the EU region in production; 14-day retention |
| n8n host (EU server) | Processor | All workflow data in transit | EU | DPA with the host |
| Consultant (Roodabeh Seif) | Processor | Access for maintenance | Germany | Art. 28 contract with the pizzeria |

**Before going live:** sign the Art. 28 contract between pizzeria and consultant; accept the providers' data processing terms in each account; publish the privacy notice; set the 30-day deletion job; switch LangSmith to the EU region and stop sending phone numbers to it.
