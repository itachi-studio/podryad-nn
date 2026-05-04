# Podryad NN

Корпоративный сайт строительной компании (Астана, Казахстан).
Многостраничник, 6 страниц: Главная · О компании · Услуги ·
Проекты · Материалы · Контакты.

Реализация — handoff из claude.ai/design (bundle
`5jt0z9LSpjilPdO9MQIN8A`).

## Стек

Статический SPA на React 18 (UMD) + Babel standalone из CDN —
JSX компилится в браузере. Hash-based routing (`/#projects`).
Один `index.html` + `styles.css` + JSX-компоненты.

Сборки нет — деплой как есть. Если позже понадобятся чистые URL
и лучше TTI — пересобрать через Vite.

## Структура

```
index.html              — entry
styles.css              — токены и стили (3 mobile breakpoints)
components/
  shared.jsx            — Nav, Footer, общие примитивы
  home.jsx              — HomePage
  pages.jsx             — About / Services / Projects / Materials / Contacts
  contacts-materials.jsx — DEAD CODE, дубликат из чата (не загружается в HTML)
assets/                 — фото со стройплощадок и материалов из презентации
slides/                 — рендеры PDF-презентации (только для референса, в .vercelignore)
uploads/                — оригинальный PDF (только для референса, в .vercelignore)
```

## Локальный запуск

```bash
python3 -m http.server 8000
# или
npx serve .
```

Открыть http://localhost:8000

## Деплой

```bash
# из корня landings/Podryad-NN
vercel --prod --yes --token "$VERCEL_TOKEN"
```

## Placeholders — заменить по факту

- **Email** `info@podryad-nn.kz` — выдуман дизайнером.
- **Телефон** `+7 747 777 8088` — placeholder.
- **Адрес** `г. Астана, ул. Бейімбет Майлина, 1А` — placeholder.
- **БИН** `210340034563` — placeholder.
- **Карта** на странице «Контакты» — статичная заглушка, заменить
  на embed 2GIS / Google Maps.
- **Логотипы заказчиков** на странице «Проекты» — текст,
  подменить на реальные.
- **Форма** — `onSubmit` показывает success-state в самой
  странице, на бэкенд ничего не уходит. Когда определимся куда
  слать — допилить (mailto / Formspree / телеграм-бот).
