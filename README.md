# SWEEPER Detail clean 2.0

Новая версия сайта клининговой компании на Next.js 16, React 19 и TypeScript.

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000). Украинская версия находится на `/`, английская — на `/en`.

## Проверка

```bash
npm run lint
npm run build
```

## Реклама и аналитика

Скопируйте `.env.example` в `.env.local` и при необходимости измените:

- `NEXT_PUBLIC_GOOGLE_ADS_ID` — Google Ads tag ID;
- `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL` — label конверсии;
- `NEXT_PUBLIC_SITE_URL` — канонический адрес сайта.

Событие конверсии отправляется при звонке, переходе в Telegram и клике по email. Открытие контактного окна учитывается только как интерес к контакту (`contact_intent`), чтобы не отправлять одну и ту же рекламную конверсию дважды за этот сценарий.

## Основные файлы

- `src/data/site-content.ts` — весь контент на украинском и английском;
- `src/components/landing-page.tsx` — секции лендинга;
- `src/components/landing.module.css` — визуальная система и адаптивность;
- `src/lib/site.ts` — контакты, соцсети и адрес сайта;
- `public/images/work` — галерея выполненных работ.
