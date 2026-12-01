// Node "01 Filter message" — Code node, mode: Run Once for All Items
// WhatsApp also sends status updates (sent, delivered, read). We only continue for real messages.
const value = $input.first().json;
const message = (value.messages || [])[0];

if (!message || !['text', 'interactive', 'button'].includes(message.type)) {
  return []; // nothing to do: the workflow stops here
}
return [{ json: value }];
