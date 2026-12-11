import nodemailer from "nodemailer";

export interface OrderNotificationItem {
  name:      string;
  quantity:  number;
  /** Unit price in DH, when known */
  unitPrice?: number | null;
}

export interface OrderNotificationData {
  orderId:   string | number;
  fullName:  string;
  phone:     string;
  city:      string;
  address:   string;
  items:     OrderNotificationItem[];
  /** Free gift line (e.g. "Double Display Stand"), if the order qualified */
  gift?:     string | null;
  /** Delivery fee in DH, included in total */
  shipping?: number;
  /** Estimated total in DH, shipping included (WooCommerce stays the source of truth) */
  total?:    number | null;
}

/** Customer input goes into HTML email — escape it. */
function esc(v: unknown): string {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ── Gmail ─────────────────────────────────────────────────── */

function buildEmailHtml(d: OrderNotificationData): string {
  const rows: string[] = d.items
    .filter((i) => i.quantity > 0)
    .map(
      (i) =>
        `<tr><td style="padding:6px 8px">${esc(i.name)}</td><td style="padding:6px 8px">${i.quantity}</td>` +
        `<td style="padding:6px 8px">${i.unitPrice != null ? `${i.unitPrice * i.quantity} DH` : "—"}</td></tr>`,
    );
  if (d.gift) rows.push(`<tr><td style="padding:6px 8px">🎁 Free gift: ${esc(d.gift)}</td><td style="padding:6px 8px">1</td><td style="padding:6px 8px">0 DH</td></tr>`);

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;color:#222">
  <h2 style="color:#a80e18;border-bottom:2px solid #a80e18;padding-bottom:8px">
    New Order — Nakama Store Morocco
  </h2>
  <p><strong>Order ID:</strong> ${esc(d.orderId)}</p>
  <h3 style="margin-top:20px">Customer</h3>
  <table style="width:100%;border-collapse:collapse">
    <tr><td style="padding:4px 0;color:#555;width:120px">Name</td><td><strong>${esc(d.fullName)}</strong></td></tr>
    <tr><td style="padding:4px 0;color:#555">Phone</td><td><strong>${esc(d.phone)}</strong></td></tr>
    <tr><td style="padding:4px 0;color:#555">City</td><td>${esc(d.city)}</td></tr>
    <tr><td style="padding:4px 0;color:#555">Address</td><td>${esc(d.address)}</td></tr>
  </table>
  <h3 style="margin-top:20px">Items Ordered</h3>
  <table style="width:100%;border-collapse:collapse;border:1px solid #eee">
    <thead>
      <tr style="background:#f5f5f5">
        <th style="padding:8px;text-align:left;border-bottom:1px solid #eee">Product</th>
        <th style="padding:8px;text-align:left;border-bottom:1px solid #eee">Qty</th>
        <th style="padding:8px;text-align:left;border-bottom:1px solid #eee">Subtotal</th>
      </tr>
    </thead>
    <tbody>${rows.join("")}</tbody>
  </table>
  ${d.total != null ? `<p style="margin-top:12px;font-size:16px"><strong>Estimated total: ${d.total} DH</strong></p>` : ""}
  <p style="margin-top:24px;font-size:13px;color:#888">
    Delivery: 24H–48H · Shipping ${d.shipping ?? 0} DH · Cash on delivery<br>
    Call the customer to confirm the order.
  </p>
</body>
</html>`;
}

/** Mail credentials (env first). Shared by order + contact emails. */
function mailConfig() {
  const user     = process.env.GMAIL_USER     ?? "nakama.store.morocco@gmail.com";
  const password = process.env.GMAIL_APP_PASSWORD ?? "";
  const to       = process.env.ORDER_RECEIVER_EMAIL ?? "nakama.store.morocco@gmail.com, storenakama8@gmail.com";

  return { user, password, to };
}

export async function sendOrderEmail(data: OrderNotificationData): Promise<void> {
  const { user, password, to } = mailConfig();
  if (!user || !password || !to) {
    console.warn("[Nakama] Email not sent — GMAIL_USER / GMAIL_APP_PASSWORD / ORDER_RECEIVER_EMAIL missing.");
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass: password },
  });

  const subject = `New Order #${data.orderId} - ${data.fullName} (${data.city})`;

  await transporter.sendMail({
    from:    `"Nakama Store" <${user}>`,
    to,
    subject,
    html:    buildEmailHtml(data),
    text:    `New order #${data.orderId}\nName: ${data.fullName}\nPhone: ${data.phone}\nCity: ${data.city}\nAddress: ${data.address}`,
  });
}

/* ── WhatsApp via CallMeBot ────────────────────────────────── */

export async function sendWhatsAppNotification(data: OrderNotificationData): Promise<void> {
  const phone  = process.env.CALLMEBOT_PHONE;
  const apiKey = process.env.CALLMEBOT_API_KEY;

  if (!phone || !apiKey) {
    console.warn("[Nakama] WhatsApp not sent — CALLMEBOT_PHONE / CALLMEBOT_API_KEY missing.");
    return;
  }

  const lines: string[] = [
    `🗡️ New Order #${data.orderId} — Nakama Store`,
    ``,
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `City: ${data.city}`,
    `Address: ${data.address}`,
    ``,
  ];

  for (const item of data.items) {
    if (item.quantity > 0) lines.push(`• ${item.name} x${item.quantity}`);
  }
  if (data.gift) lines.push(`• 🎁 Free gift: ${data.gift} x1`);
  if (data.total != null) lines.push(``, `Estimated total: ${data.total} DH`);
  lines.push(``, `Shipping: ${data.shipping ?? 0} DH. Call customer to confirm. COD.`);

  const text = encodeURIComponent(lines.join("\n"));
  const url  = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${text}&apikey=${apiKey}`;

  const res = await fetch(url);
  if (!res.ok) {
    console.error("[Nakama] CallMeBot error:", res.status, await res.text());
  }
}


/* ── Contact form ──────────────────────────────────────────── */

export interface ContactMessageData {
  name:    string;
  phone:   string;
  city:    string;
  message: string;
}

export async function sendContactEmail(d: ContactMessageData): Promise<void> {
  const { user, password, to } = mailConfig();
  if (!user || !password || !to) {
    console.warn("[Nakama] Contact email not sent — mail credentials missing.");
    return;
  }
  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass: password } });
  await transporter.sendMail({
    from:    `"Nakama Store" <${user}>`,
    to,
    subject: `New message — ${d.name} (${d.city})`,
    html: `
<!DOCTYPE html><html><head><meta charset="utf-8" /></head>
<body style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;color:#222">
  <h2 style="color:#a80e18;border-bottom:2px solid #a80e18;padding-bottom:8px">New contact message — Nakama Store</h2>
  <p><strong>Name:</strong> ${esc(d.name)}<br><strong>Phone:</strong> ${esc(d.phone)}<br><strong>City:</strong> ${esc(d.city)}</p>
  <p style="white-space:pre-wrap;background:#f6f6f6;padding:12px;border-radius:6px">${esc(d.message || "(no message)")}</p>
  <p style="font-size:13px;color:#888">Reply to the customer on WhatsApp.</p>
</body></html>`,
    text: `New message\nName: ${d.name}\nPhone: ${d.phone}\nCity: ${d.city}\n\n${d.message}`,
  });
}

export async function sendContactWhatsApp(d: ContactMessageData): Promise<void> {
  const phone  = process.env.CALLMEBOT_PHONE;
  const apiKey = process.env.CALLMEBOT_API_KEY;
  if (!phone || !apiKey) return;
  const text = encodeURIComponent(
    [`💬 New message — Nakama Store`, ``, `Name: ${d.name}`, `Phone: ${d.phone}`, `City: ${d.city}`, ``, d.message || "(no message)"].join("\n"),
  );
  const res = await fetch(`https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${text}&apikey=${apiKey}`);
  if (!res.ok) console.error("[Nakama] CallMeBot error:", res.status, await res.text());
}
