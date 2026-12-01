# Capstone Round 1: AI order assistant for a small pizzeria

**Client (invented):** Pizzeria Sole, Siegen. 8 people. Owner Chleo thinks AI is "a black box".
**Problem:** at peak hours the phone rings unanswered and WhatsApp messages wait 15–20 minutes. In our synthetic data that is 196 lost contacts and about €4,400 of lost revenue in 4 weeks.
**Idea:** an AI assistant on WhatsApp that reads orders, while prices, totals and rules stay in normal code and a person accepts every order.

**Data rule:** all data is synthetic. No real company or personal data.

## What is where

| Requirement | Where |
|---|---|
| 1. Sector research and data | `research/sector_research.md`, `data/` |
| 2. Opportunities and risks | `research/opportunities_risks.md` |
| 3. Use cases | `research/use_cases.md` |
| 4. Tableau dashboard | [Tableau Public](https://public.tableau.com/views/PizzeriaDashboard_17961165961110/PizzeriaDashboard), `dashboard/dashboard_documentation.md` |
| 5. n8n proof of concept | `n8n/workflow.json`, `n8n/workflow_documentation.md` |
| 6. LangSmith monitoring | `langsmith/trace_orders.py`, `langsmith/langsmith_documentation.md` |
| 7. Cost and timeline | `cost_estimation/cost_analysis.md`, `cost_estimation/timeline_estimate.md` |
| 8. Decision after feedback | `feedback/round1_decision.md` |

## Run the LangSmith sample

```
pip install -r requirements.txt
cp .env.example .env      # then add your keys
python langsmith/trace_orders.py
```

## Regenerate the synthetic data

```
cd data
python generate_synthetic_data.py
```
