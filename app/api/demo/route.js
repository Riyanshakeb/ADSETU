import { appendFile, mkdir } from 'node:fs/promises';
export const runtime = 'nodejs';

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const name = String(b.name || '').trim().slice(0, 80);
  const email = String(b.email || '').trim().slice(0, 120);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return Response.json({ error: 'Enter your name and a valid email.' }, { status: 400 });
  try {
    await mkdir('data', { recursive: true });
    await appendFile('data/leads.jsonl', JSON.stringify({ name, email, at: new Date().toISOString() }) + '\n');
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'Could not save. Please try again later.' }, { status: 500 });
  }
}
