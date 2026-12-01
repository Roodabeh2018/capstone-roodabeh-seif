// Node "03 Rules" — Code node, mode: Run Once for All Items
// The AI only READ the message. Here, normal code decides everything:
// prices, totals, what is missing, what we reply. All reply texts are fixed templates,
// so the bot can never promise something the pizzeria did not approve.
const ctx = $('02 Prepare context').first().json;
const ai = $input.first().json.output || {};
const s = ctx.settings;
const lang = ai.language === 'en' ? 'en' : 'de';

const T = {
  de: {
    welcome: `Hallo! 👋 Ich bin der automatische Bestell-Assistent (KI) der ${s.shop_name}. Ein Mitarbeiter prüft jede Bestellung. Schreib „Mensch“, wenn du mit dem Team sprechen möchtest.`,
    closed: `Wir haben gerade geschlossen 🌙 Öffnungszeiten: ${s.opening_hours_de}. Du kannst trotzdem bestellen – wir bereiten alles zu, sobald wir öffnen.`,
    ask_items: (menu) => `Was möchtest du bestellen? Unsere Karte: ${menu}`,
    unknown: (x, menu) => `„${x}“ haben wir leider nicht auf der Karte. Unsere Karte: ${menu}`,
    ask_mode: 'Möchtest du abholen oder sollen wir liefern?',
    ask_address: 'Wohin sollen wir liefern? Bitte schick Straße und Hausnummer.',
    pickup: (t) => `Abholung${t ? ' um ' + t : ''}`,
    delivery: (a, t) => `Lieferung an ${a}${t ? ' um ' + t : ''}`,
    wait: (m) => `Wartezeit ca. ${m} Min.`,
    wait_busy: (m) => `Heute ist viel los: Wartezeit ca. ${m} Min.`,
    summary: (lines, total, mode, wait) => `Deine Bestellung:\n${lines}\nGesamt: ${total} €\n${mode}\n${wait}\n\nStimmt das? Antworte mit *JA* zum Bestätigen.`,
    confirmed: (id) => `Danke! 🍕 Bestellung #${id} ist an die Küche gegangen. Du bekommst gleich eine Bestätigung vom Team.`,
    preorder_note: 'Hinweis: Wir haben gerade geschlossen – deine Bestellung wird beim Öffnen zubereitet.',
    human: `Alles klar, ich gebe dich an unser Team weiter. Jemand meldet sich gleich bei dir. Dringend? Ruf uns an: ${s.shop_phone}`,
    cancel: 'Kein Problem, deine Bestellung ist storniert. Schreib einfach, wenn du etwas bestellen möchtest.',
    opening_hours: `Unsere Öffnungszeiten: ${s.opening_hours_de}`,
    delivery_area: s.delivery_area_de,
    menu: (menu) => `Unsere Karte: ${menu}`,
    allergens: `Zu Allergenen gebe ich im Chat keine Auskunft, damit nichts Falsches gesagt wird. Bitte ruf uns an: ${s.shop_phone}`,
    order_status: 'Ich frage in der Küche nach – das Team meldet sich gleich bei dir.',
    question_other: `Das kann ich leider nicht beantworten. Unser Team hilft dir gern: ${s.shop_phone}`,
    not_understood: 'Das habe ich leider nicht verstanden. Schreib zum Beispiel: „2 Margherita zum Abholen um 19 Uhr“ – oder „Mensch“ für unser Team.',
    not_ready: 'Deine Bestellung ist noch nicht vollständig.',
    kitchen_order: (id, lines, total, mode, phone, pre) => `🍕 Neue Bestellung #${id}${pre ? ' (Vorbestellung)' : ''}\n${lines}\nGesamt: ${total} €\n${mode}\nKunde: +${phone}\n\nAntworte: OK ${id} oder NEIN ${id}`,
    kitchen_human: (phone, text) => `🙋 Kunde +${phone} möchte mit jemandem sprechen:\n„${text}“`,
  },
  en: {
    welcome: `Hi! 👋 I'm the automated order assistant (AI) of ${s.shop_name}. A team member checks every order. Write “human” to talk to the team.`,
    closed: `We're closed right now 🌙 Opening hours: ${s.opening_hours_en}. You can still order – we'll prepare it as soon as we open.`,
    ask_items: (menu) => `What would you like to order? Our menu: ${menu}`,
    unknown: (x, menu) => `Sorry, “${x}” is not on our menu. Our menu: ${menu}`,
    ask_mode: 'Would you like to pick it up, or should we deliver?',
    ask_address: 'Where should we deliver? Please send street and house number.',
    pickup: (t) => `Pickup${t ? ' at ' + t : ''}`,
    delivery: (a, t) => `Delivery to ${a}${t ? ' at ' + t : ''}`,
    wait: (m) => `Waiting time about ${m} min.`,
    wait_busy: (m) => `It's very busy today: waiting time about ${m} min.`,
    summary: (lines, total, mode, wait) => `Your order:\n${lines}\nTotal: €${total}\n${mode}\n${wait}\n\nIs that right? Reply *YES* to confirm.`,
    confirmed: (id) => `Thank you! 🍕 Order #${id} has gone to the kitchen. The team will confirm in a moment.`,
    preorder_note: "Note: we're closed right now – your order will be prepared when we open.",
    human: `Sure, I'm passing you to our team. Someone will get back to you shortly. Urgent? Call us: ${s.shop_phone}`,
    cancel: "No problem, your order is cancelled. Just write when you'd like to order.",
    opening_hours: `Our opening hours: ${s.opening_hours_en}`,
    delivery_area: s.delivery_area_en,
    menu: (menu) => `Our menu: ${menu}`,
    allergens: `I don't give allergen information in the chat, so nothing wrong is said. Please call us: ${s.shop_phone}`,
    order_status: "I'm checking with the kitchen – the team will get back to you shortly.",
    question_other: `Sorry, I can't answer that. Our team is happy to help: ${s.shop_phone}`,
    not_understood: "Sorry, I didn't understand. You can write for example: “2 Margherita for pickup at 7 pm” – or “human” for our team.",
    not_ready: 'Your order is not complete yet.',
    kitchen_order: (id, lines, total, mode, phone, pre) => `🍕 New order #${id}${pre ? ' (pre-order)' : ''}\n${lines}\nTotal: €${total}\n${mode}\nCustomer: +${phone}\n\nReply: OK ${id} or NEIN ${id}`,
    kitchen_human: (phone, text) => `🙋 Customer +${phone} wants to talk to someone:\n“${text}”`,
  },
}[lang];

// ---------- helpers ----------
const findItem = (name) => {
  const low = String(name).trim().toLowerCase();
  return ctx.menu.find((m) => m.name.toLowerCase() === low || m.aliases.includes(low));
};
const money = (x) => (lang === 'de' ? x.toFixed(2).replace('.', ',') : x.toFixed(2));
const menuList = ctx.menu.map((m) => `${m.name} ${money(m.price_eur)} €`).join(', ');

// Prices come ONLY from the menu sheet. Unknown items never get a price.
const items = [];
const unknown = [...(ai.unknown_items || [])];
for (const it of ai.items || []) {
  const m = findItem(it.name);
  const qty = Math.min(Math.max(parseInt(it.quantity, 10) || 1, 1), 20);
  if (m) items.push({ name: m.name, quantity: qty, unit_price_eur: m.price_eur });
  else unknown.push(it.name);
}
const draft = {
  items,
  pickup_or_delivery: ['pickup', 'delivery'].includes(ai.pickup_or_delivery) ? ai.pickup_or_delivery : null,
  time: ai.time ? String(ai.time).trim() : null,
  address: ai.address ? String(ai.address).trim() : null,
};
const total = items.reduce((sum, i) => sum + i.quantity * i.unit_price_eur, 0);
const lines = items.map((i) => `• ${i.quantity}× ${i.name} – ${money(i.quantity * i.unit_price_eur)} €`).join('\n');
const modeLine = draft.pickup_or_delivery === 'delivery' ? T.delivery(draft.address, draft.time) : T.pickup(draft.time);
const waitMin = s.busy_mode ? s.busy_wait_min : (draft.pickup_or_delivery === 'delivery' ? s.delivery_wait_min : s.pickup_wait_min);
const waitLine = s.busy_mode ? T.wait_busy(waitMin) : T.wait(waitMin);
const missing = items.length === 0 ? 'items'
  : !draft.pickup_or_delivery ? 'mode'
  : draft.pickup_or_delivery === 'delivery' && !draft.address ? 'address'
  : null;

// ---------- decide ----------
let replies = [];
let stage = ctx.stage === 'done' ? 'new' : ctx.stage;
let order = null;
let kitchen_text = null;
let saveDraft = draft;

if (ctx.is_new_customer) replies.push(T.welcome);
if (!s.is_open && ['new', 'done'].includes(ctx.stage)) replies.push(T.closed);

const askNext = () => {
  if (unknown.length) replies.push(T.unknown(unknown.join(', '), menuList));
  if (missing === 'items') { if (!unknown.length) replies.push(T.ask_items(menuList)); stage = 'ordering'; }
  else if (missing === 'mode') { replies.push(T.ask_mode); stage = 'ordering'; }
  else if (missing === 'address') { replies.push(T.ask_address); stage = 'ordering'; }
  else { replies.push(T.summary(lines, money(total), modeLine, waitLine)); stage = 'awaiting_confirmation'; }
};

switch (ai.intent) {
  case 'human':
    replies.push(T.human);
    kitchen_text = T.kitchen_human(ctx.phone, ctx.text);
    stage = 'handover';
    break;
  case 'cancel':
    replies.push(T.cancel);
    saveDraft = { items: [], pickup_or_delivery: null, time: null, address: null };
    stage = 'new';
    break;
  case 'question': {
    const topic = ai.question_topic || 'other';
    const answer = { opening_hours: T.opening_hours, delivery_area: T.delivery_area, menu: T.menu(menuList),
      prices: T.menu(menuList), allergens: T.allergens, order_status: T.order_status }[topic] || T.question_other;
    replies.push(answer);
    if (topic === 'order_status') kitchen_text = T.kitchen_human(ctx.phone, ctx.text);
    break;
  }
  case 'confirm':
    if (ctx.stage === 'awaiting_confirmation' && !missing && !unknown.length) {
      const id = String(10000 + (Date.now() % 90000)); // 5 digits, never starts with 0
      order = {
        order_id: id,
        created_at: new Date().toISOString(),
        phone: ctx.phone,
        items: items.map((i) => `${i.quantity}x ${i.name}`).join(', '),
        mode: draft.pickup_or_delivery,
        time: draft.time || '',
        address: draft.address || '',
        total_eur: money(total),
        status: 'new',
        preorder: s.is_open ? 'no' : 'yes',
        language: lang,
      };
      replies.push(T.confirmed(id));
      if (!s.is_open) replies.push(T.preorder_note);
      kitchen_text = T.kitchen_order(id, lines, money(total), modeLine, ctx.phone, !s.is_open);
      saveDraft = { items: [], pickup_or_delivery: null, time: null, address: null };
      stage = 'done';
    } else {
      if (missing) replies.push(T.not_ready);
      askNext();
    }
    break;
  case 'order':
    askNext();
    break;
  default: // greeting, other
    if (items.length) askNext();
    else if (ai.intent === 'greeting') replies.push(T.ask_items(menuList));
    else replies.push(T.not_understood);
}

return [{
  json: {
    phone: ctx.phone,
    reply: replies.join('\n\n'),
    stage,
    draft_json: JSON.stringify(saveDraft),
    language: lang,
    updated_at: new Date().toISOString(),
    save_order: order !== null,
    order,
    notify_kitchen: kitchen_text !== null,
    kitchen_text,
    kitchen_whatsapp: s.kitchen_whatsapp,
  },
}];
