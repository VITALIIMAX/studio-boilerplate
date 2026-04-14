export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  phone: string;
  email: string;
  address: string;
  telegram: string;
  colors: {
    primary: string;
    primaryHover: string;
    fontDisplay: string;
    fontBody: string;
  };
  locales: string[];
  defaultLocale: string;
  features: {
    blog: boolean;
    darkMode: boolean;
    quiz: boolean;
    exitPopup: boolean;
    socialProof: boolean;
    countdown: boolean;
    clientDashboard: boolean;
    plausibleAnalytics: boolean;
    telegramBot: boolean;
    multiregion: boolean;
    yandexMetrika: boolean;
    googleAnalytics: boolean;
  };
  integrations: {
    telegramBotToken: string;
    telegramChatId: string;
    plausibleDomain: string;
    yandexMetrikaId: string;
    googleAnalyticsId: string;
  };
  seo: {
    ogImage: string;
    jsonLdType: 'LocalBusiness' | 'Organization';
  };
}

export const siteConfig: SiteConfig = {
  name: 'FinTrack',
  tagline: 'Портфель под контролем',
  description:
    'Дневник инвестора с ИИ-ассистентом. Собирайте акции и крипту в одном приложении — получайте умную аналитику каждый день.',
  url: process.env.PUBLIC_SITE_URL ?? 'https://fintrack.app',
  logo: '/logo.svg',
  phone: '+7 (999) 000-00-00',
  email: 'hello@fintrack.app',
  address: 'Москва, Россия',
  telegram: 'https://t.me/fintrack_app',
  colors: {
    primary: '#2563eb',
    primaryHover: '#1d4ed8',
    fontDisplay: "'Cabinet Grotesk', sans-serif",
    fontBody: "'Satoshi', sans-serif",
  },
  locales: ['ru'],
  defaultLocale: 'ru',
  features: {
    blog: false,
    darkMode: true,
    quiz: true,
    exitPopup: true,
    socialProof: true,
    countdown: true,
    clientDashboard: false,
    plausibleAnalytics: false,
    telegramBot: true,
    multiregion: false,
    yandexMetrika: false,
    googleAnalytics: false,
  },
  integrations: {
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN ?? '',
    telegramChatId: process.env.TELEGRAM_CHAT_ID ?? '',
    plausibleDomain: process.env.PLAUSIBLE_SITE_ID ?? '',
    yandexMetrikaId: process.env.YANDEX_METRIKA_ID ?? '',
    googleAnalyticsId: process.env.GOOGLE_ANALYTICS_ID ?? '',
  },
  seo: {
    ogImage: '/og-fintrack.jpg',
    jsonLdType: 'Organization',
  },
};
