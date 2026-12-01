// Node "04 Kitchen command" — Code node, mode: Run Once for All Items
// The kitchen answers a new order with "OK 12345" or "NEIN 12345" on WhatsApp.
const ctx = $('02 Prepare context').first().json;
const match = ctx.text.match(/^\s*(ok|ja|yes|nein|no)\s*#?\s*(\d{3,})/i);

if (!match) {
  return [{ json: { valid: false, phone: ctx.phone,
    kitchen_reply: 'Bitte antworte mit „OK 12345“ oder „NEIN 12345“ (die Bestellnummer).' } }];
}
const accepted = ['ok', 'ja', 'yes'].includes(match[1].toLowerCase());
return [{ json: { valid: true, phone: ctx.phone, order_id: match[2],
  status: accepted ? 'accepted' : 'rejected' } }];
