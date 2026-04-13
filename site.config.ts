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
  name: 'Студия',
  tagline: 'Создаём сайты, которые работают',
  description:
    'Профессиональная разработка сайтов и цифровых продуктов. Дизайн, разработка, SEO.',
  url: process.env.PUBLIC_SITE_URL ?? 'https://example.ru',
  logo: '/logo.svg',
  phone: '+7 (999) 000-00-00',
  email: 'hello@example.ru',
  address: 'Москва, Россия',
  telegram: 'https://t.me/example',
  colors: {
    primary: '#01696f',
    primaryHover: '#0c4e54',
    fontDisplay: "'Cabinet Grotesk', sans-serif",
    fontBody: "'Satoshi', sans-serif",
  },
  locales: ['ru'],
  defaultLocale: 'ru',
  features: {
    blog: false,
    darkMode: true,
    quiz: false,
    exitPopup: false,
    socialProof: false,
    countdown: false,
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
    ogImage: '/og-default.jpg',
    jsonLdType: 'LocalBusiness',
  },
};
