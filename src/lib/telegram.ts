const BOT_TOKEN = import.meta.env.TELEGRAM_BOT_TOKEN as string | undefined;
const CHAT_ID = import.meta.env.TELEGRAM_CHAT_ID as string | undefined;

export interface TelegramMessage {
  text: string;
  parseMode?: 'HTML' | 'Markdown' | 'MarkdownV2';
}

export async function sendTelegramMessage(msg: TelegramMessage): Promise<boolean> {
  if (!BOT_TOKEN || !CHAT_ID) {
    console.warn('[Telegram] BOT_TOKEN or CHAT_ID not set — message skipped');
    return false;
  }

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: msg.text,
          parse_mode: msg.parseMode ?? 'HTML',
        }),
      }
    );
    if (!res.ok) {
      const err = await res.text();
      console.error('[Telegram] API error:', err);
      return false;
    }
    return true;
  } catch (e) {
    console.error('[Telegram] Fetch failed:', e);
    return false;
  }
}

export function formatContactMessage(data: {
  name: string;
  phone: string;
  message: string;
  page?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}): string {
  const lines = [
    '📬 <b>Новая заявка с сайта</b>',
    '',
    `👤 <b>Имя:</b> ${escape(data.name)}`,
    `📞 <b>Телефон:</b> ${escape(data.phone)}`,
    `💬 <b>Сообщение:</b> ${escape(data.message)}`,
  ];
  if (data.page) lines.push(`📄 <b>Страница:</b> ${escape(data.page)}`);
  if (data.utmSource) lines.push(`🔗 <b>Источник:</b> ${escape(data.utmSource)}`);
  if (data.utmMedium) lines.push(`📡 <b>Канал:</b> ${escape(data.utmMedium)}`);
  if (data.utmCampaign) lines.push(`🎯 <b>Кампания:</b> ${escape(data.utmCampaign)}`);
  return lines.join('\n');
}

export function formatQuizMessage(data: {
  step1Answer: string;
  step2Answer: string;
  name: string;
  phone: string;
  utmSource?: string;
}): string {
  return [
    '🎯 <b>Новая заявка с квиза</b>',
    '',
    `📋 <b>Задача:</b> ${escape(data.step1Answer)}`,
    `💰 <b>Бюджет:</b> ${escape(data.step2Answer)}`,
    `👤 <b>Имя:</b> ${escape(data.name)}`,
    `📞 <b>Телефон:</b> ${escape(data.phone)}`,
    ...(data.utmSource ? [`🔗 <b>Источник:</b> ${escape(data.utmSource)}`] : []),
  ].join('\n');
}

function escape(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
