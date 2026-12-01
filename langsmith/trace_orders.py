"""Run 3 synthetic WhatsApp orders through the AI and trace every call in LangSmith.

Setup:
    pip install -r requirements.txt
    copy .env.example to .env and add your keys
    python langsmith/trace_orders.py
"""
import csv
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI
from langsmith import traceable
from langsmith.wrappers import wrap_openai

ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / ".env", override=True)

client = wrap_openai(OpenAI())  # every OpenAI call is recorded in LangSmith

PROMPT = """You are the order assistant of a small pizzeria.
Menu (EUR): Margherita 8.50, Salami 9.50, Tonno 10.00, Funghi 9.50, Hawaii 10.00,
Diavola 10.50, Vegetariana 10.50, Quattro Formaggi 11.00, Pasta Bolognese 9.00,
Pasta Carbonara 9.50, Insalata Mista 6.50, Cola 0.33l 2.50, Wasser 0.5l 2.00, Tiramisu 4.50
Rules: only use menu items, never invent prices, pickup_or_delivery is "pickup" or "delivery".
Return JSON with: items (name, quantity, unit_price_eur), pickup_or_delivery, time,
needs_clarification, reply_to_customer.

Customer message:
{message}"""


@traceable(name="parse_order")
def parse_order(message: str) -> str:
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": PROMPT.format(message=message)}],
        response_format={"type": "json_object"},
    )
    return response.choices[0].message.content


if __name__ == "__main__":
    with open(ROOT / "data" / "whatsapp_messages.csv", encoding="utf-8") as f:
        orders = [row for row in csv.DictReader(f) if row["type"] == "order"][:3]

    for row in orders:
        print(row["message_id"], parse_order(row["text"]))
