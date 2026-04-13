import type { APIRoute } from 'astro';
import { sendTelegramMessage, formatContactMessage } from '../../lib/telegram';

export const prerender = false;

// In-memory rate limiter: IP → [timestamp, ...]
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT = 5;
const WINDOW_MS = 60_000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (rateLimitMap.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  rateLimitMap.set(ip, hits);
  return hits.length > RATE_LIMIT;
}

export const POST: APIRoute = async ({ request }) => {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    request.headers.get('x-real-ip') ??
    'unknown';

  if (isRateLimited(ip)) {
    return new Response(
      JSON.stringify({ error: 'Слишком много запросов. Попробуйте позже.' }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
    );
  }

  let body: {
    name?: string;
    phone?: string;
    message?: string;
    page?: string;
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return new Response(
      JSON.stringify({ error: 'Неверный формат данных' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const name = (body.name ?? '').trim();
  const phone = (body.phone ?? '').trim();
  const message = (body.message ?? '').trim();

  if (!name || !phone) {
    return new Response(
      JSON.stringify({ error: 'Имя и телефон обязательны' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const text = formatContactMessage({
    name,
    phone,
    message,
    page: body.page,
    utmSource: body.utmSource,
    utmMedium: body.utmMedium,
    utmCampaign: body.utmCampaign,
  });

  await sendTelegramMessage({ text });

  return new Response(
    JSON.stringify({ success: true }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};
