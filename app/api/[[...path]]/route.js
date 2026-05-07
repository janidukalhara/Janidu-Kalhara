import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

let client;
async function getDb() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL);
    await client.connect();
  }
  return client.db(process.env.DB_NAME || 'portfolio');
}

const escapeHtml = (s = '') =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
   .replace(/"/g, '&quot;').replace(/'/g, '&#039;').replace(/\n/g, '<br/>');

async function sendViaResend({ name, email, message }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM || 'onboarding@resend.dev';
  const to = process.env.RESEND_TO;
  if (!apiKey || !to) return { ok: false, reason: 'Resend not configured' };

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;background:#0a0a0a;padding:24px;color:#fff">
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:560px;margin:0 auto;background:#111;border:1px solid #1f2937;border-radius:14px;overflow:hidden">
        <tr><td style="padding:24px;border-bottom:1px solid #1f2937">
          <div style="font-size:11px;letter-spacing:0.3em;text-transform:uppercase;color:#00f5ff;margin-bottom:6px;font-family:monospace">New Portfolio Message</div>
          <div style="font-size:22px;font-weight:800;color:#fff">${escapeHtml(name)}</div>
          <div style="font-size:13px;color:#9ca3af;margin-top:4px">${escapeHtml(email)}</div>
        </td></tr>
        <tr><td style="padding:24px">
          <div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#9ca3af;margin-bottom:10px;font-family:monospace">Message</div>
          <div style="font-size:15px;line-height:1.65;color:#e5e7eb">${escapeHtml(message)}</div>
        </td></tr>
        <tr><td style="padding:18px 24px;background:#0b0b0b;border-top:1px solid #1f2937;font-size:11px;color:#6b7280">
          Sent via janidu-portfolio.preview.emergentagent.com
        </td></tr>
      </table>
    </div>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: `Janidu Portfolio <${from}>`,
        to: [to],
        reply_to: email,
        subject: `Portfolio contact — ${name}`,
        html,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return { ok: false, reason: data?.message || data?.error || 'send_failed', status: r.status, data };
    return { ok: true, id: data.id };
  } catch (e) {
    return { ok: false, reason: e.message };
  }
}

export async function GET(request, { params }) {
  const path = params.path?.join('/') || '';
  if (path === 'health') return NextResponse.json({ status: 'ok', service: 'janidu-portfolio' });
  return NextResponse.json({ message: 'Janidu 3D Portfolio API' });
}

export async function POST(request, { params }) {
  const path = params.path?.join('/') || '';
  try {
    if (path === 'contact') {
      const body = await request.json();
      const { name, email, message } = body || {};
      if (!name || !email || !message) {
        return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
      }

      // 1) Persist to MongoDB
      const db = await getDb();
      const doc = {
        id: crypto.randomUUID(),
        name, email, message,
        createdAt: new Date().toISOString(),
      };
      await db.collection('messages').insertOne(doc);

      // 2) Email via Resend
      const sent = await sendViaResend({ name, email, message });

      return NextResponse.json({ ok: true, id: doc.id, emailed: sent.ok, emailError: sent.ok ? null : sent.reason });
    }
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
