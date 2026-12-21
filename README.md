# SimpleCalendar

Telegram Mini App: календарь с заметками по дням.

## Запуск на GitHub Pages
1. Settings → Pages → Source: `main` / `/ (root)`.
2. Открой `https://<username>.github.io/SimpleCalendar/`.
3. Эту ссылку укажи в `WEBAPP_URL` бота.

## Telegram Bot (Cloudflare Worker)
Файл: `worker.js`

Переменные окружения:
- `BOT_TOKEN` — токен от @BotFather
- `WEBAPP_URL` — ссылка на GitHub Pages
- `WEBHOOK_SECRET` — любая строка (опционально)

Webhook:
```text
https://api.telegram.org/bot<BOT_TOKEN>/setWebhook?url=https://<worker-url>/&secret_token=<WEBHOOK_SECRET>