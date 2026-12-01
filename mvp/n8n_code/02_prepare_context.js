// Node "02 Prepare context" — Code node, mode: Run Once for All Items
// Collects everything the next steps need: the message, the owner's settings, the menu
// and this customer's open draft order.
const trigger = $('WhatsApp Trigger').first().json;
const message = trigger.messages[0];
const phone = String(message.from);
const text = String(
  message.text?.body || message.interactive?.button_reply?.title || message.button?.text || ''
).trim().slice(0, 500);

// Settings sheet: one row per setting (columns: key, value)
const raw = {};
for (const row of $('Get settings').all()) raw[row.json.key] = row.json.value;
const yes = (v) => v === true || ['true', 'yes', 'ja', '1'].includes(String(v).trim().toLowerCase());
const settings = {
  shop_name: raw.shop_name || 'Pizzeria Sole',
  is_open: yes(raw.is_open),
  busy_mode: yes(raw.busy_mode),
  pickup_wait_min: Number(raw.pickup_wait_min || 20),
  delivery_wait_min: Number(raw.delivery_wait_min || 40),
  busy_wait_min: Number(raw.busy_wait_min || 60),
  opening_hours_de: raw.opening_hours_de || '',
  opening_hours_en: raw.opening_hours_en || '',
  delivery_area_de: raw.delivery_area_de || '',
  delivery_area_en: raw.delivery_area_en || '',
  shop_phone: raw.shop_phone || '',
  kitchen_whatsapp: String(raw.kitchen_whatsapp || '').replace(/\D/g, ''),
};

// Menu sheet: only items marked available
const menu = $('Get menu').all()
  .map((r) => r.json)
  .filter((m) => m.name && !['no', 'nein', 'false'].includes(String(m.available).trim().toLowerCase()))
  .map((m) => ({
    name: String(m.name).trim(),
    price_eur: Number(String(m.price_eur).replace(',', '.')),
    aliases: String(m.aliases || '').split(',').map((a) => a.trim().toLowerCase()).filter(Boolean),
  }));

// This customer's conversation row (may be empty for a new customer)
const conv = $('Get conversation').first()?.json || {};
let draft = { items: [], pickup_or_delivery: null, time: null, address: null };
try {
  if (conv.draft_json) draft = { ...draft, ...JSON.parse(conv.draft_json) };
} catch (e) { /* broken draft: start fresh */ }

return [{
  json: {
    phone,
    text,
    is_new_customer: !conv.phone,
    stage: conv.stage || 'new',
    draft,
    draft_text: JSON.stringify(draft),
    settings,
    menu,
    menu_names: menu.map((m) => m.name).join(', '),
    is_kitchen: settings.kitchen_whatsapp !== '' && phone === settings.kitchen_whatsapp,
  },
}];
