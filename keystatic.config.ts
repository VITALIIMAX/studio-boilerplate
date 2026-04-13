import { config, collection, singleton, fields } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },
  ui: {
    brand: { name: 'Studio CMS' },
  },

  collections: {
    posts: collection({
      label: 'Записи блога',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Заголовок' } }),
        publishedAt: fields.date({ label: 'Дата публикации' }),
        coverImage: fields.image({
          label: 'Обложка',
          directory: 'public/images/posts',
          publicPath: '/images/posts',
        }),
        tags: fields.array(fields.text({ label: 'Тег' }), {
          label: 'Теги',
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          itemLabel: (props: any) => props.fields.value.value as string,
        }),
        category: fields.text({ label: 'Категория' }),
        excerpt: fields.text({ label: 'Описание', multiline: true }),
        content: fields.mdx({ label: 'Контент' }),
      },
    }),

    services: collection({
      label: 'Услуги',
      slugField: 'title',
      path: 'src/content/services/*',
      schema: {
        title: fields.slug({ name: { label: 'Название' } }),
        shortDescription: fields.text({ label: 'Краткое описание', multiline: true }),
        fullDescription: fields.text({ label: 'Полное описание', multiline: true }),
        price: fields.text({ label: 'Цена (например: от 30 000 ₽)' }),
        icon: fields.text({ label: 'Иконка (emoji)' }),
        order: fields.number({ label: 'Порядок отображения', defaultValue: 0 }),
      },
    }),

    cases: collection({
      label: 'Кейсы',
      slugField: 'title',
      path: 'src/content/cases/*',
      schema: {
        title: fields.slug({ name: { label: 'Название проекта' } }),
        niche: fields.text({ label: 'Ниша' }),
        coverImage: fields.image({
          label: 'Обложка',
          directory: 'public/images/cases',
          publicPath: '/images/cases',
        }),
        description: fields.text({ label: 'Описание', multiline: true }),
        resultMetric: fields.text({ label: 'Результат (метрика)' }),
      },
    }),

    faq: collection({
      label: 'FAQ',
      slugField: 'question',
      path: 'src/content/faq/*',
      schema: {
        question: fields.slug({ name: { label: 'Вопрос' } }),
        answer: fields.text({ label: 'Ответ', multiline: true }),
        order: fields.number({ label: 'Порядок', defaultValue: 0 }),
      },
    }),
  },

  singletons: {
    home: singleton({
      label: 'Главная страница',
      path: 'src/content/pages/home',
      schema: {
        heroHeadline: fields.text({ label: 'Заголовок хиро' }),
        heroSubheadline: fields.text({ label: 'Подзаголовок хиро', multiline: true }),
        heroCtaText: fields.text({ label: 'Текст кнопки CTA' }),
        heroCtaHref: fields.text({ label: 'Ссылка кнопки CTA' }),
        features: fields.array(
          fields.object({
            icon: fields.text({ label: 'Иконка (emoji)' }),
            title: fields.text({ label: 'Заголовок' }),
            description: fields.text({ label: 'Описание', multiline: true }),
          }),
          {
            label: 'Преимущества',
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            itemLabel: (props: any) => props.fields.title.value as string,
          }
        ),
        stats: fields.array(
          fields.object({
            value: fields.text({ label: 'Значение' }),
            label: fields.text({ label: 'Подпись' }),
            suffix: fields.text({ label: 'Суффикс (например: +)' }),
          }),
          {
            label: 'Статистика',
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            itemLabel: (props: any) => props.fields.label.value as string,
          }
        ),
      },
    }),

    about: singleton({
      label: 'О компании',
      path: 'src/content/pages/about',
      schema: {
        headline: fields.text({ label: 'Заголовок' }),
        lead: fields.text({ label: 'Вводный текст', multiline: true }),
        team: fields.array(
          fields.object({
            name: fields.text({ label: 'Имя' }),
            role: fields.text({ label: 'Должность' }),
            photo: fields.image({
              label: 'Фото',
              directory: 'public/images/team',
              publicPath: '/images/team',
            }),
          }),
          {
            label: 'Команда',
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            itemLabel: (props: any) => props.fields.name.value as string,
          }
        ),
      },
    }),
  },
});
