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

export async function GET(request, { params }) {
  const path = params.path?.join('/') || '';
  if (path === 'health') {
    return NextResponse.json({ status: 'ok', service: 'janidu-portfolio' });
  }
  return NextResponse.json({ message: 'Janidu 3D Portfolio API' });
}

export async function POST(request, { params }) {
  const path = params.path?.join('/') || '';
  try {
    if (path === 'contact') {
      const body = await request.json();
      const { name, email, message } = body;
      if (!name || !email || !message) {
        return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
      }
      const db = await getDb();
      const doc = {
        id: crypto.randomUUID(),
        name, email, message,
        createdAt: new Date().toISOString(),
      };
      await db.collection('messages').insertOne(doc);
      return NextResponse.json({ ok: true, id: doc.id });
    }
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
