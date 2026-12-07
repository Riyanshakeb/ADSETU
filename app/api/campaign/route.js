import { safeFetch } from '../../../lib/safeFetch';
import { readPage, aiCampaign } from '../../../lib/campaign';
export const runtime = 'nodejs';

export async function POST(req) {
  let url, market;
  try {
    const body = await req.json();
    const raw = String(body.url || '').trim();
    url = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw);
    market = String(body.market || 'IN');
    if (!url.hostname.includes('.')) throw new Error();
  } catch {
    return Response.json({ error: 'Enter a valid product URL, like yourstore.com' }, { status: 400 });
  }
  try {
    const page = readPage(await safeFetch(url.href), url.href);
    return Response.json({ page, ...(await aiCampaign(page, market)) });
  } catch (e) {
    console.error(e.message);
    return Response.json({ error: 'Could not read that page. Check the address, or try another public page.' }, { status: 422 });
  }
}
