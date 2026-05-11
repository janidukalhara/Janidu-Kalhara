import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  const path = params.path?.join('/') || '';
  if (path === 'health') return NextResponse.json({ status: 'ok', service: 'janidu-portfolio' });
  return NextResponse.json({ message: 'Janidu 3D Portfolio API' });
}

export async function POST(request, { params }) {
  return NextResponse.json({ error: 'Use Formspree directly from the frontend.' }, { status: 410 });
}