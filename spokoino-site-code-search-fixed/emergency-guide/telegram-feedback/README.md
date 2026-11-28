# Telegram feedback endpoint (Cloudflare Worker)

Этот Worker принимает отзывы с сайта и пересылает их в Telegram. Токен бота хранится только в секретах Worker, не в файлах сайта.

## 1. Подготовь Telegram
1. Открой своего бота и нажми **Start** (или отправь `/start`).
2. Узнай свой числовой Telegram chat ID. Его можно посмотреть через надёжный способ/бота для определения ID. Не публикуй этот ID, если не хочешь раскрывать его.
3. Токен бота никому не отправляй и не добавляй в файлы сайта.

## 2. Создай Cloudflare Worker
1. Войди в Cloudflare и открой **Workers & Pages** → **Create** → **Worker**.
2. Создай Worker и замени пример кода содержимым файла `worker.js` из этой папки.
3. В настройках Worker → **Settings** → **Variables and Secrets** добавь:
   - `BOT_TOKEN` — Secret с токеном от BotFather.
   - `CHAT_ID` — переменная со своим числовым Telegram chat ID.
   - `ALLOWED_ORIGINS` — строка со списком разрешённых источников через запятую. Для локальной проверки: `http://localhost:8000`. После публикации добавь origin сайта GitHub Pages, например `https://USERNAME.github.io` (без пути в конце). Замени на свой настоящий адрес.
4. Сохрани и задеплой Worker. Скопируй его URL вида `https://имя-воркера.твой-аккаунт.workers.dev`.

## 3. Подключи сайт
Открой `app.js` и замени значение `FEEDBACK_ENDPOINT`:
`PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE`
на URL своего Worker в кавычках.

## 4. Запусти сайт локально
Не открывай `index.html` двойным кликом: у `file://` нет обычного web origin, и браузер может заблокировать запрос. В папке `emergency-guide` выполни:
- Windows: `py -m http.server 8000`
- macOS/Linux: `python3 -m http.server 8000`

Затем открой `http://localhost:8000`. Убедись, что `http://localhost:8000` есть в `ALLOWED_ORIGINS`.

## 5. Важно
- Worker URL сам по себе не делает отзыв приватным: любой может отправить запрос, если узнает адрес. Для публичного сайта добавь rate limiting (например, Cloudflare Rate Limiting/WAF), мониторинг и при необходимости CAPTCHA. Honeypot и ограничения длины — лишь базовая защита.
- Не проси у посетителей пароли, телефоны или другие личные данные.
- Отправь боту `/start`, иначе бот обычно не сможет первым написать тебе в личный чат.
- Никогда не коммить `BOT_TOKEN` в GitHub и не вставляй его в `app.js`.
