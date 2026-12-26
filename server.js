"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const PDFDocument = require("pdfkit");

const ROOT = __dirname;
const DATA_FILE = path.join(ROOT, "data", "vouchers.json");
const COURSE_LESSONS = 13;
const MINIMUM_COINS = 100;
const MAXIMUM_COINS = COURSE_LESSONS * 10;
const MAX_REQUEST_BYTES = 16 * 1024;
const PRIZES = [
  { id: "cash", label: "50 000 so‘m pul mukofoti" },
  { id: "lavash", label: "Lavash" },
  { id: "app", label: "1-bosqich mustaqil ingliz tili ilovasi" }
];
const STATIC_FILES = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/script.js", ["script.js", "text/javascript; charset=utf-8"]],
  ["/style.css", ["style.css", "text/css; charset=utf-8"]]
]);

loadEnvFile();

function loadEnvFile() {
  const file = path.join(ROOT, ".env");
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || Object.prototype.hasOwnProperty.call(process.env, match[1])) continue;
    process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}

function settings() {
  return {
    botToken: process.env.TELEGRAM_BOT_TOKEN || "",
    adminChatId: process.env.TELEGRAM_ADMIN_CHAT_ID || "",
    webhookSecret: process.env.TELEGRAM_WEBHOOK_SECRET || "",
    botUsername: (process.env.TELEGRAM_BOT_USERNAME || "").replace(/^@/, "").trim(),
    phone: process.env.PUBLIC_PHONE || "+998889072827"
  };
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function selectPrize(randomInt = crypto.randomInt) {
  const index = randomInt(PRIZES.length);
  if (!Number.isInteger(index) || index < 0 || index >= PRIZES.length) {
    throw new Error("Tasodifiy sovg‘a tanlash natijasi yaroqsiz.");
  }
  return PRIZES[index];
}

function makeVoucherCode() {
  return `TQ-${crypto.randomBytes(6).toString("hex").toUpperCase()}`;
}

function cleanName(value, field, maxLength) {
  if (typeof value !== "string") throw new HttpError(400, `${field}ni kiriting.`);
  const name = value.normalize("NFC").trim().replace(/\s+/g, " ");
  if (!name || name.length > maxLength || !/^[\p{L}\p{M}][\p{L}\p{M}\s.'’‘-]*$/u.test(name)) {
    throw new HttpError(400, `${field} to‘g‘ri kiritilmagan.`);
  }
  return name;
}

function validateClaimPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "Vaucher so‘rovi noto‘g‘ri.");
  }
  if (typeof body.clientId !== "string" || !/^[a-f0-9-]{36}$/i.test(body.clientId)) {
    throw new HttpError(400, "Vaucher so‘rovi uchun profil identifikatori yaroqsiz.");
  }
  if (!Number.isInteger(body.coins) || body.coins < MINIMUM_COINS || body.coins > MAXIMUM_COINS) {
    throw new HttpError(400, "Vaucher uchun 100–130 tanga kerak.");
  }
  if (body.completedLessons !== COURSE_LESSONS) {
    throw new HttpError(400, "Vaucher olish uchun barcha 13 dars tugallangan bo‘lishi kerak.");
  }
  if (body.guardianConsent !== true) {
    throw new HttpError(400, "Ota-ona yoki vasiy roziligi kerak.");
  }
  return {
    clientId: body.clientId.toLowerCase(),
    firstName: cleanName(body.firstName, "Ism", 40),
    lastName: cleanName(body.lastName, "Familiya", 50),
    coins: body.coins,
    completedLessons: body.completedLessons
  };
}

function asciiPdfText(value) {
  return String(value)
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/·/g, " | ");
}

function createVoucherPdf(voucher) {
  return new Promise((resolve, reject) => {
    const document = new PDFDocument({ size: "A5", margin: 0, info: { Title: "Tilga qadam - sovg'a vaucheri", Author: "Tilga qadam" } });
    const chunks = [];
    document.on("data", (chunk) => chunks.push(chunk));
    document.on("end", () => resolve(Buffer.concat(chunks)));
    document.on("error", reject);

    document.rect(0, 0, document.page.width, document.page.height).fill("#f5faef");
    document.roundedRect(22, 22, document.page.width - 44, document.page.height - 44, 14).lineWidth(2).stroke("#75a957");
    document.roundedRect(22, 22, document.page.width - 44, 125, 14).fill("#4f873d");
    document.fillColor("#f5ffeb").font("Helvetica-Bold").fontSize(13).text("TILGA QADAM  |  ROUND UP 0", 40, 48, { align: "center" });
    document.fillColor("#ffffff").fontSize(22).text(asciiPdfText("SOVG‘A VAUCHERI"), 40, 77, { align: "center" });
    document.fillColor("#dcebd4").font("Helvetica").fontSize(8).text(asciiPdfText("Mustaqil o‘quv qo‘llanma, rasmiy kitob emas"), 40, 122, { align: "center" });
    document.fillColor("#355c2d").font("Helvetica").fontSize(10).text(asciiPdfText("O‘quvchi"), 45, 170);
    document.fillColor("#263b24").font("Helvetica-Bold").fontSize(17).text(asciiPdfText(`${voucher.firstName} ${voucher.lastName}`), 45, 190, { width: document.page.width - 90, align: "center" });
    document.fillColor("#71856a").font("Helvetica").fontSize(9).text("VAUCHER KODI", 45, 238, { align: "center" });
    document.roundedRect(55, 256, document.page.width - 110, 42, 8).fill("#e8f3dd");
    document.fillColor("#315d2b").font("Helvetica-Bold").fontSize(20).text(voucher.code, 60, 267, { align: "center" });
    const prize = PRIZES.find((item) => item.id === voucher.prizeId);
    document.fillColor("#355c2d").font("Helvetica-Bold").fontSize(12).text(asciiPdfText("Tasodifiy sovg‘a"), 45, 325, { align: "center" });
    document.fillColor("#243d20").fontSize(13).text(asciiPdfText(prize ? prize.label : "Sovg‘a"), 45, 346, { align: "center", width: document.page.width - 90 });
    document.fillColor("#8b6b32").font("Helvetica-Bold").fontSize(9).text(asciiPdfText("TASHKILOTCHI TEKSHIRUVI KUTILMOQDA"), 35, 405, { align: "center", width: document.page.width - 70 });
    document.fillColor("#697663").font("Helvetica").fontSize(9).text(asciiPdfText("13 dars va kamida 100 tanga natijasi tekshirilgach mukofot topshiriladi."), 48, 427, { align: "center", width: document.page.width - 96, lineGap: 3 });
    document.fillColor("#697663").fontSize(8).text(asciiPdfText("Kodni Telegram botga yuboring va tashkilotchiga qo‘ng‘iroq qiling. Ushbu PDF tasdiqlangan pul yoki sovg‘a emas."), 48, 475, { align: "center", width: document.page.width - 96, lineGap: 3 });
    document.end();
  });
}

const vouchersByCode = new Map();
const voucherCodeByClientId = new Map();
const claimLocks = new Map();
let persistQueue = Promise.resolve();

function loadVoucherStore() {
  try {
    const records = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    if (!Array.isArray(records)) throw new Error("Vaucherlar saqlangan faylning shakli noto‘g‘ri.");
    for (const record of records) {
      if (!record || !/^TQ-[A-F0-9]{12}$/.test(record.code) || typeof record.clientId !== "string") {
        throw new Error("Vaucherlar saqlangan faylda yaroqsiz yozuv bor.");
      }
      vouchersByCode.set(record.code, record);
      voucherCodeByClientId.set(record.clientId, record.code);
    }
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
}

loadVoucherStore();

function persistVoucherStore() {
  const snapshot = JSON.stringify([...vouchersByCode.values()], null, 2);
  const write = persistQueue.catch(() => {}).then(async () => {
    const directory = path.dirname(DATA_FILE);
    await fs.promises.mkdir(directory, { recursive: true });
    const temporaryFile = `${DATA_FILE}.tmp`;
    await fs.promises.writeFile(temporaryFile, snapshot, { encoding: "utf8", mode: 0o600 });
    await fs.promises.rename(temporaryFile, DATA_FILE);
  });
  persistQueue = write;
  return write;
}

function publicVoucher(voucher) {
  return {
    code: voucher.code,
    prizeId: voucher.prizeId,
    createdAt: voucher.createdAt,
    status: "pending_verification"
  };
}

function telegramReady() {
  const config = settings();
  return Boolean(config.botToken && config.adminChatId && config.webhookSecret && config.botUsername);
}

async function telegramRequest(method, payload, isForm = false) {
  const config = settings();
  if (!config.botToken) throw new Error("Telegram bot tokeni serverda sozlanmagan.");
  const response = await fetch(`https://api.telegram.org/bot${config.botToken}/${method}`, {
    method: "POST",
    body: isForm ? payload : JSON.stringify(payload),
    headers: isForm ? undefined : { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(12000)
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result || result.ok !== true) {
    const description = result && result.description ? result.description : `Telegram API xatosi (${response.status}).`;
    throw new Error(description);
  }
  return result.result;
}

function findPrize(prizeId) {
  return PRIZES.find((prize) => prize.id === prizeId);
}

function voucherNotification(voucher, redemption = false) {
  const prize = findPrize(voucher.prizeId);
  const heading = redemption ? "O‘quvchi kodini Telegram botga yubordi." : "Yangi vaucher so‘rovi.";
  return [
    heading,
    `O‘quvchi: ${voucher.firstName} ${voucher.lastName}`,
    `Kod: ${voucher.code}`,
    `Sovg‘a: ${prize ? prize.label : "Noma’lum sovg‘a"}`,
    `Natija: ${voucher.completedLessons}/13 dars, ${voucher.coins} tanga`,
    `So‘rov vaqti: ${voucher.createdAt}`,
    `PDF olish uchun botga /voucher ${voucher.code} yuboring.`
  ].join("\n");
}

async function createOrGetVoucher(payload) {
  const claim = validateClaimPayload(payload);
  const previous = claimLocks.get(claim.clientId);
  if (previous) return previous;
  const operation = (async () => {
    let voucherCode = voucherCodeByClientId.get(claim.clientId);
    let voucher = voucherCode ? vouchersByCode.get(voucherCode) : null;
    if (!voucher) {
      const prize = selectPrize();
      voucher = {
        ...claim,
        code: makeVoucherCode(),
        prizeId: prize.id,
        createdAt: new Date().toISOString(),
        guardianConsentAt: new Date().toISOString(),
        notificationSent: false,
        redemptionRequested: false,
        redemptionNotificationSent: false
      };
      vouchersByCode.set(voucher.code, voucher);
      voucherCodeByClientId.set(claim.clientId, voucher.code);
      await persistVoucherStore();
    }
    if (!voucher.notificationSent) {
      await telegramRequest("sendMessage", {
        chat_id: settings().adminChatId,
        text: voucherNotification(voucher)
      });
      voucher.notificationSent = true;
      await persistVoucherStore();
    }
    return publicVoucher(voucher);
  })();
  claimLocks.set(claim.clientId, operation);
  try {
    return await operation;
  } finally {
    claimLocks.delete(claim.clientId);
  }
}

async function sendVoucherPdf(chatId, voucher) {
  const pdf = await createVoucherPdf(voucher);
  const form = new FormData();
  form.append("chat_id", String(chatId));
  form.append("caption", `Vaucher ${voucher.code} — tashkilotchi tekshiruvi kutilmoqda.`);
  form.append("document", new Blob([pdf], { type: "application/pdf" }), `vaucher-${voucher.code}.pdf`);
  await telegramRequest("sendDocument", form, true);
}

function safeCompare(left, right) {
  const first = Buffer.from(String(left));
  const second = Buffer.from(String(right));
  return first.length === second.length && crypto.timingSafeEqual(first, second);
}

async function handleTelegramUpdate(update) {
  const message = update && update.message;
  if (!message || !message.chat || message.chat.type !== "private" || typeof message.text !== "string") return;
  const config = settings();
  const chatId = String(message.chat.id);
  const text = message.text.trim();
  const isAdmin = config.adminChatId && chatId === config.adminChatId;

  if (/^\/chatid(?:@\w+)?$/i.test(text)) {
    await telegramRequest("sendMessage", {
      chat_id: chatId,
      text: `Ushbu suhbatning chat ID raqami: ${chatId}`
    });
    return;
  }

  const adminVoucherCommand = text.match(/^\/voucher(?:@\w+)?\s+(TQ-[A-F0-9]{12})$/i);
  if (adminVoucherCommand && isAdmin) {
    const voucher = vouchersByCode.get(adminVoucherCommand[1].toUpperCase());
    if (!voucher) {
      await telegramRequest("sendMessage", { chat_id: chatId, text: "Bu kod bo‘yicha vaucher topilmadi." });
      return;
    }
    await sendVoucherPdf(chatId, voucher);
    return;
  }

  const deleteCommand = text.match(/^\/delete(?:@\w+)?\s+(TQ-[A-F0-9]{12})$/i);
  if (deleteCommand && isAdmin) {
    const code = deleteCommand[1].toUpperCase();
    const voucher = vouchersByCode.get(code);
    if (!voucher) {
      await telegramRequest("sendMessage", { chat_id: chatId, text: "Bu kod bo‘yicha yozuv topilmadi." });
      return;
    }
    vouchersByCode.delete(code);
    voucherCodeByClientId.delete(voucher.clientId);
    await persistVoucherStore();
    await telegramRequest("sendMessage", { chat_id: chatId, text: `Vaucher ${code} va unga tegishli ism-familiya yozuvi o‘chirildi.` });
    return;
  }

  if (isAdmin) {
    await telegramRequest("sendMessage", {
      chat_id: chatId,
      text: "Buyruqlar: /voucher KOD — PDF olish; /delete KOD — vaucher ma’lumotlarini o‘chirish."
    });
    return;
  }

  const submittedCode = text.match(/^(?:\/start(?:@\w+)?\s+|\/voucher(?:@\w+)?\s+)?(TQ-[A-F0-9]{12})$/i);
  if (!submittedCode) {
    await telegramRequest("sendMessage", {
      chat_id: chatId,
      text: "Vaucher kodini yuboring. Kod olingach, tashkilotchiga qo‘ng‘iroq qilib, ota-ona yoki vasiy bilan birga natijani tasdiqlating."
    });
    return;
  }
  const voucher = vouchersByCode.get(submittedCode[1].toUpperCase());
  if (!voucher) {
    await telegramRequest("sendMessage", { chat_id: chatId, text: "Kod topilmadi. Vaucher kodini qayta tekshirib yuboring." });
    return;
  }
  if (!config.adminChatId) {
    await telegramRequest("sendMessage", { chat_id: chatId, text: "Tashkilotchi bot sozlamalarini yakunlamagan. Keyinroq qayta urinib ko‘ring." });
    return;
  }
  if (!voucher.redemptionNotificationSent) {
    voucher.redemptionRequested = true;
    await persistVoucherStore();
    await telegramRequest("sendMessage", {
      chat_id: config.adminChatId,
      text: voucherNotification(voucher, true)
    });
    voucher.redemptionNotificationSent = true;
    await persistVoucherStore();
  }
  await telegramRequest("sendMessage", {
    chat_id: chatId,
    text: "Kodingiz tashkilotchiga yetkazildi. Mukofotni olish uchun ko‘rsatilgan telefon raqamiga qo‘ng‘iroq qiling. Mukofot natija tekshirilgandan keyin beriladi."
  });
}

function jsonResponse(response, status, value) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(value));
}

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let tooLarge = false;
    request.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_REQUEST_BYTES) {
        tooLarge = true;
        chunks.length = 0;
        return;
      }
      if (!tooLarge) chunks.push(chunk);
    });
    request.on("end", () => {
      if (tooLarge) reject(new HttpError(413, "So‘rov hajmi ruxsat etilganidan katta."));
      else resolve(Buffer.concat(chunks).toString("utf8"));
    });
    request.on("error", reject);
  });
}

function isSameOrigin(request) {
  const origin = request.headers.origin;
  if (!origin || !request.headers.host) return false;
  try {
    const parsed = new URL(origin);
    return ["http:", "https:"].includes(parsed.protocol) && parsed.host === request.headers.host;
  } catch (error) {
    return false;
  }
}

const claimAttempts = new Map();
function allowClaimAttempt(request) {
  const address = request.socket.remoteAddress || "unknown";
  const now = Date.now();
  if (claimAttempts.size > 1000) {
    for (const [key, value] of claimAttempts) {
      if (now - value.startedAt > 60_000) claimAttempts.delete(key);
    }
  }
  const previous = claimAttempts.get(address) || { startedAt: now, count: 0 };
  if (now - previous.startedAt > 60_000) {
    claimAttempts.set(address, { startedAt: now, count: 1 });
    return true;
  }
  if (previous.count >= 5) return false;
  previous.count += 1;
  claimAttempts.set(address, previous);
  return true;
}

async function handleRequest(request, response) {
  const requestUrl = new URL(request.url, "http://localhost");
  if (request.method === "GET" && requestUrl.pathname === "/api/config") {
    const config = settings();
    jsonResponse(response, 200, {
      phone: config.phone,
      botUsername: config.botUsername,
      telegramReady: telegramReady()
    });
    return;
  }

  if (request.method === "POST" && requestUrl.pathname === "/api/vouchers") {
    if (!isSameOrigin(request)) {
      jsonResponse(response, 403, { message: "Vaucher so‘rovi faqat shu ilovadan yuborilishi kerak." });
      return;
    }
    if (!allowClaimAttempt(request)) {
      jsonResponse(response, 429, { message: "Juda ko‘p so‘rov yuborildi. Bir daqiqadan keyin urinib ko‘ring." });
      return;
    }
    if (!request.headers["content-type"] || !request.headers["content-type"].startsWith("application/json")) {
      jsonResponse(response, 415, { message: "So‘rov JSON formatida bo‘lishi kerak." });
      return;
    }
    if (!telegramReady()) {
      jsonResponse(response, 503, { message: "Telegram bot server sozlamalari tayyor emas. Vaucher so‘rovi yuborilmadi." });
      return;
    }
    const bodyText = await readRequestBody(request);
    let body;
    try {
      body = JSON.parse(bodyText);
    } catch (error) {
      throw new HttpError(400, "So‘rov ma’lumotlarini o‘qib bo‘lmadi.");
    }
    const voucher = await createOrGetVoucher(body);
    jsonResponse(response, 200, { voucher });
    return;
  }

  if (request.method === "POST" && requestUrl.pathname === "/api/telegram/webhook") {
    const config = settings();
    if (!config.botToken || !config.webhookSecret) {
      jsonResponse(response, 503, { message: "Telegram webhook serverda sozlanmagan." });
      return;
    }
    if (!safeCompare(request.headers["x-telegram-bot-api-secret-token"] || "", config.webhookSecret)) {
      jsonResponse(response, 403, { message: "Webhook tekshiruvi muvaffaqiyatsiz." });
      return;
    }
    const bodyText = await readRequestBody(request);
    let update;
    try {
      update = JSON.parse(bodyText);
    } catch (error) {
      throw new HttpError(400, "Telegram update JSON formatida emas.");
    }
    await handleTelegramUpdate(update);
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
    response.end("OK");
    return;
  }

  if (request.method === "GET" || request.method === "HEAD") {
    const file = STATIC_FILES.get(requestUrl.pathname);
    if (!file) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Topilmadi.");
      return;
    }
    const content = await fs.promises.readFile(path.join(ROOT, file[0]));
    response.writeHead(200, {
      "Content-Type": file[1],
      "Content-Length": content.length,
      "Cache-Control": requestUrl.pathname === "/index.html" || requestUrl.pathname === "/" ? "no-cache" : "no-cache",
      "X-Content-Type-Options": "nosniff"
    });
    response.end(request.method === "HEAD" ? undefined : content);
    return;
  }

  jsonResponse(response, 404, { message: "Manzil topilmadi." });
}

function createAppServer() {
  return http.createServer((request, response) => {
    handleRequest(request, response).catch((error) => {
      if (response.headersSent || response.destroyed) {
        console.error("So‘rovni bajarishda xato yuz berdi.", error);
        return;
      }
      const status = error instanceof HttpError ? error.status : 500;
      if (status >= 500) console.error("So‘rovni bajarishda xato yuz berdi.", error);
      jsonResponse(response, status, {
        message: error instanceof HttpError ? error.message : "Serverda xatolik yuz berdi. Keyinroq qayta urinib ko‘ring."
      });
    });
  });
}

if (require.main === module) {
  const server = createAppServer();
  const port = Number.parseInt(process.env.PORT || "3000", 10);
  const host = process.env.HOST || "127.0.0.1";
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("PORT qiymati yaroqsiz.");
  server.listen(port, host, () => {
    console.log(`Tilga qadam serveri ishga tushdi: http://${host}:${port}`);
  });
}

module.exports = {
  createAppServer,
  createVoucherPdf,
  makeVoucherCode,
  selectPrize,
  validateClaimPayload
};
