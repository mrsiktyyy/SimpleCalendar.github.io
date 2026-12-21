export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method !== "POST") {
      return new Response("SimpleCalendar bot is running", { status: 200 });
    }

    if (env.WEBHOOK_SECRET) {
      const secret = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
      if (secret !== env.WEBHOOK_SECRET) {
        return new Response("forbidden", { status: 403 });
      }
    }

    let update;
    try {
      update = await request.json();
    } catch {
      return new Response("bad json", { status: 400 });
    }

    try {
      await handleUpdate(update, env);
    } catch (err) {
      console.error(err);
    }

    return new Response("ok");
  },
};

async function handleUpdate(update, env) {
  const msg = update.message || update.edited_message;
  if (!msg || !msg.text) return;

  const chatId = msg.chat.id;
  const text = msg.text.trim();

  if (text === "/start" || text.startsWith("/start ")) {
    await sendMessage(
      env.BOT_TOKEN,
      chatId,
      "Привет! Нажми кнопку ниже, чтобы открыть SimpleCalendar.",
      {
        inline_keyboard: [[
          { text: "📅 Открыть календарь", web_app: { url: env.WEBAPP_URL } }
        ]]
      }
    );
    return;
  }

  if (text === "/calendar" || text === "/help") {
    await sendMessage(
      env.BOT_TOKEN,
      chatId,
      "Открой календарь кнопкой ниже:",
      {
        inline_keyboard: [[
          { text: "📅 Открыть календарь", web_app: { url: env.WEBAPP_URL } }
        ]]
      }
    );
    return;
  }

  await sendMessage(env.BOT_TOKEN, chatId, "Напиши /start или /calendar, чтобы открыть календарь.");
}

async function sendMessage(token, chatId, text, replyMarkup) {
  const body = { chat_id: chatId, text };
  if (replyMarkup) body.reply_markup = replyMarkup;

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    console.error("Telegram API error:", await res.text());
  }
}