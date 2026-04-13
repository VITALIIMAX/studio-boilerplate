import type { APIRoute } from 'astro';
import { sendTelegramMessage, formatQuizMessage } from '../../lib/telegram';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  let body: {
    step1Answer?: string;
    step2Answer?: string;
    name?: string;
    phone?: string;
    utmSource?: string;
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

  if (!name || !phone) {
    return new Response(
      JSON.stringify({ error: 'Имя и телефон обязательны' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const text = formatQuizMessage({
    step1Answer: body.step1Answer ?? 'не указано',
    step2Answer: body.step2Answer ?? 'не указано',
    name,
    phone,
    utmSource: body.utmSource,
  });

  await sendTelegramMessage({ text });

  return new Response(
    JSON.stringify({ success: true }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};
