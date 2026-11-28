/**
 * Cloudflare Worker: forwards site feedback to a Telegram chat.
 * Configure these as Worker secrets/variables:
 *   BOT_TOKEN       (secret)
 *   CHAT_ID         (variable or secret; numeric Telegram chat ID)
 *   ALLOWED_ORIGINS (comma-separated, e.g. http://localhost:8000,https://YOURNAME.github.io)
 */
function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "")
    .split(",").map(v => v.trim()).filter(Boolean);
  const headers = {
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8"
  };
  if (allowed.includes(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return { headers, allowed: allowed.includes(origin) };
}
function json(data, status, headers) {
  return new Response(JSON.stringify(data), { status, headers });
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}
export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (request.method === "OPTIONS") {
      if (!cors.allowed) return json({ ok: false, error: "Origin not allowed" }, 403, cors.headers);
      return new Response(null, { status: 204, headers: cors.headers });
    }
    if (request.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405, cors.headers);
    if (!cors.allowed) return json({ ok: false, error: "Origin not allowed" }, 403, cors.headers);
    if (!env.BOT_TOKEN || !env.CHAT_ID) return json({ ok: false, error: "Server is not configured" }, 500, cors.headers);

    let body;
    try { body = await request.json(); } catch { return json({ ok: false, error: "Invalid JSON" }, 400, cors.headers); }
    const type = String(body.type || "Отзыв").slice(0, 40);
    const rating = String(body.rating || "Не указана").slice(0, 20);
    const message = String(body.message || "").trim();
    if (message.length < 5 || message.length > 1500) {
      return json({ ok: false, error: "Сообщение должно содержать от 5 до 1500 символов" }, 400, cors.headers);
    }

    const text = [
      "📝 <b>Новый отзыв с сайта «Спокойно»</b>",
      "<b>Тип:</b> " + escapeHtml(type),
      "<b>Оценка:</b> " + escapeHtml(rating),
      "",
      "<b>Сообщение:</b>",
      escapeHtml(message)
    ].join("\n");

    try {
      const telegramResponse = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: env.CHAT_ID, text, parse_mode: "HTML", disable_web_page_preview: true })
      });
      const result = await telegramResponse.json();
      if (!telegramResponse.ok || !result.ok) {
        return json({ ok: false, error: "Telegram не принял сообщение" }, 502, cors.headers);
      }
      return json({ ok: true }, 200, cors.headers);
    } catch {
      return json({ ok: false, error: "Не удалось связаться с Telegram" }, 502, cors.headers);
    }
  }
};
