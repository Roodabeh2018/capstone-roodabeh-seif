// Node "05 Customer update" — Code node, mode: Run Once for All Items
// Builds the message for the customer after the kitchen decided.
const cmd = $('04 Kitchen command').first().json;
const order = $('Get order').first()?.json || {};
const s = $('02 Prepare context').first().json.settings;

if (!order.phone) {
  return [{ json: { found: false, kitchen_reply: `Bestellung #${cmd.order_id} nicht gefunden.` } }];
}
const en = order.language === 'en';
const text = cmd.status === 'accepted'
  ? (en ? `✅ The kitchen accepted your order #${cmd.order_id}. Enjoy your meal!`
        : `✅ Die Küche hat deine Bestellung #${cmd.order_id} angenommen. Guten Appetit!`)
  : (en ? `❌ Sorry, we can't accept order #${cmd.order_id} right now. Please call us: ${s.shop_phone}`
        : `❌ Leider können wir Bestellung #${cmd.order_id} gerade nicht annehmen. Bitte ruf uns an: ${s.shop_phone}`);

return [{ json: { found: true, order_id: String(cmd.order_id), status: cmd.status,
  customer_phone: String(order.phone), customer_text: text,
  kitchen_reply: `Bestellung #${cmd.order_id}: ${cmd.status === 'accepted' ? 'angenommen ✅' : 'abgelehnt ❌'}` } }];
