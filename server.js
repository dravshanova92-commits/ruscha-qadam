const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");

const port = Number(process.env.PORT || 8000);
const host = "0.0.0.0";
const root = __dirname;
const ownerPhone = process.env.OWNER_PHONE || "+998889072827";
const certificateRequests = new Map();

function getLanIpv4Addresses() {
    return Object.values(os.networkInterfaces())
        .flat()
        .filter((network) => network && network.family === "IPv4" && !network.internal)
        .map((network) => network.address);
}

const contentTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".mp4": "video/mp4",
    ".svg": "image/svg+xml"
};

function sendJson(response, statusCode, payload) {
    response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(payload));
}

function isCertificateTestEnabled() {
    return typeof process.env.CERTIFICATE_TEST_KEY === "string"
        && process.env.CERTIFICATE_TEST_KEY.length >= 16;
}

function matchesCertificateTestKey(providedKey) {
    if (!isCertificateTestEnabled() || typeof providedKey !== "string") return false;
    const expected = Buffer.from(process.env.CERTIFICATE_TEST_KEY, "utf8");
    const provided = Buffer.from(providedKey, "utf8");
    return provided.length === expected.length && crypto.timingSafeEqual(provided, expected);
}

function readJson(request) {
    return new Promise((resolve, reject) => {
        let body = "";
        request.on("data", (chunk) => {
            body += chunk;
            if (body.length > 10000) {
                reject(new Error("Request too large"));
                request.destroy();
            }
        });
        request.on("end", () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch {
                reject(new Error("Invalid JSON"));
            }
        });
    });
}

function transliterateForPdf(value) {
    const letters = {
        а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z", и: "i",
        й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t",
        у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "",
        э: "e", ю: "yu", я: "ya", ў: "o", қ: "q", ғ: "g", ҳ: "h"
    };
    return String(value)
        .replace(/[А-Яа-яЁёЎўҚқҒғҲҳ]/g, (letter) => {
            const lower = letter.toLowerCase();
            const latin = letters[lower] || "";
            return letter === lower ? latin : latin.charAt(0).toUpperCase() + latin.slice(1);
        })
        .replace(/[ʻ‘’`]/g, "'")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\x20-\x7E]/g, "")
        .trim();
}

function escapePdfText(value) {
    return transliterateForPdf(value).replace(/([\\()])/g, "\\$1");
}

function createCertificatePdf(name, silverCoins) {
    const text = (value, y, size, font = "F1") => {
        const content = escapePdfText(value);
        const fitSize = Math.min(size, Math.floor(490 / (Math.max(1, content.length) * 0.52)));
        const x = Math.max(50, Math.round((595 - content.length * fitSize * 0.52) / 2));
        return `BT /${font} ${fitSize} Tf 0.16 0.19 0.28 rg 1 0 0 1 ${x} ${y} Tm (${content}) Tj ET`;
    };
    const lines = [
        "0.88 0.68 0.30 RG 3 w 38 38 519 766 re S",
        "0.88 0.68 0.30 RG 1 w 50 50 495 742 re S",
        text("BILIMDAN BOYLIKKACHA BIR QADAM", 735, 13, "F2"),
        text("SERTIFIKAT", 660, 34, "F2"),
        text("Ushbu sertifikat", 590, 18),
        text(name, 535, 28, "F2"),
        text("rus tili bosqichlarida 100 ta kumush tanga toplaganini da'vo qiladi.", 475, 15),
        text("50 000 somlik vaucher tashkilotchi tekshirganidan keyin tasdiqlanadi.", 450, 15),
        text(`Kumush tangalar: ${silverCoins} / 100`, 385, 18, "F2"),
        text(`Mukofotni tekshirish va olish uchun: ${ownerPhone}`, 325, 14),
        text("Bu hujjat mukofot da'vosi, tolov tasdig'i emas.", 265, 12),
        text(`Berilgan sana: ${new Date().toISOString().slice(0, 10)}`, 190, 13)
    ].join("\n");
    const objects = [
        "<< /Type /Catalog /Pages 2 0 R >>",
        "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>",
        `<< /Length ${Buffer.byteLength(lines, "ascii")} >>\nstream\n${lines}\nendstream`,
        "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"
    ];

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objects.forEach((object, index) => {
        offsets.push(Buffer.byteLength(pdf, "ascii"));
        pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
    });
    const xrefOffset = Buffer.byteLength(pdf, "ascii");
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    offsets.slice(1).forEach((offset) => {
        pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
    });
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
    return Buffer.from(pdf, "ascii");
}

function sendTelegramCertificate(pdf, name, silverCoins) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) {
        return Promise.reject(new Error("Telegram bot sozlanmagan. Serverda bot tokeni va chat ID kerak."));
    }

    const boundary = `----RuschaQadam${crypto.randomBytes(12).toString("hex")}`;
    const field = (key, value) => Buffer.from(
        `--${boundary}\r\nContent-Disposition: form-data; name="${key}"\r\n\r\n${value}\r\n`,
        "utf8"
    );
    const caption = `Vaucher sertifikati: ${name}\nKumush tangalar: ${silverCoins}/100\nTekshiruv va mukofot uchun telefon orqali bog‘laning: ${ownerPhone}`;
    const body = Buffer.concat([
        field("chat_id", chatId),
        field("caption", caption),
        Buffer.from(
            `--${boundary}\r\nContent-Disposition: form-data; name="document"; filename="vaucher-sertifikat.pdf"\r\nContent-Type: application/pdf\r\n\r\n`,
            "utf8"
        ),
        pdf,
        Buffer.from(`\r\n--${boundary}--\r\n`, "utf8")
    ]);

    return new Promise((resolve, reject) => {
        const request = https.request({
            hostname: "api.telegram.org",
            path: `/bot${token}/sendDocument`,
            method: "POST",
            headers: {
                "Content-Type": `multipart/form-data; boundary=${boundary}`,
                "Content-Length": body.length
            }
        }, (response) => {
            let responseBody = "";
            response.setEncoding("utf8");
            response.on("data", (chunk) => {
                responseBody += chunk;
            });
            response.on("end", () => {
                let result;
                try {
                    result = JSON.parse(responseBody);
                } catch {
                    reject(new Error("Telegramdan tushunarsiz javob keldi."));
                    return;
                }
                if (response.statusCode < 200 || response.statusCode >= 300 || !result.ok) {
                    reject(new Error("Telegram sertifikatni yubormadi. Bot va chat sozlamalarini tekshiring."));
                    return;
                }
                resolve();
            });
        });
        request.setTimeout(15000, () => request.destroy(new Error("Telegramga ulanish vaqti tugadi.")));
        request.on("error", reject);
        request.end(body);
    });
}

async function deliverCertificate(request, response, name, silverCoins) {
    const address = request.socket.remoteAddress || "unknown";
    const lastRequestAt = certificateRequests.get(address) || 0;
    if (Date.now() - lastRequestAt < 15000) {
        sendJson(response, 429, { error: "Iltimos, sertifikat yuborishdan oldin biroz kuting." });
        return;
    }
    certificateRequests.set(address, Date.now());

    try {
        const pdf = createCertificatePdf(name, silverCoins);
        await sendTelegramCertificate(pdf, name, silverCoins);
        sendJson(response, 200, { message: "Sertifikat Telegramga tekshiruv uchun yuborildi." });
    } catch (error) {
        console.error("Certificate delivery failed:", error.message);
        sendJson(response, 503, { error: error.message || "Sertifikat yuborilmadi." });
    }
}

function handleRequest(request, response) {
    const requestPath = decodeURIComponent((request.url || "/").split("?")[0]);

    if (request.method === "POST" && requestPath === "/api/certificate/send") {
        readJson(request).then(async (body) => {
            const name = typeof body.name === "string" ? body.name.trim() : "";
            const silverCoins = Number(body.silverCoins);
            if (name.length < 2 || name.length > 80 || !Number.isInteger(silverCoins) || silverCoins < 100) {
                sendJson(response, 400, { error: "Sertifikat uchun ism va 100 ta kumush tanga kerak." });
                return;
            }

            await deliverCertificate(request, response, name, Math.min(100, silverCoins));
        }).catch((error) => {
            if (!response.destroyed) sendJson(response, 400, { error: error.message });
        });
        return;
    }

    if (request.method === "POST" && requestPath === "/api/certificate/test") {
        if (!isCertificateTestEnabled()) {
            sendJson(response, 404, { error: "Test rejimi yoqilmagan." });
            return;
        }

        readJson(request).then(async (body) => {
            if (!matchesCertificateTestKey(body.testKey)) {
                sendJson(response, 401, { error: "Test kaliti noto‘g‘ri." });
                return;
            }

            const name = typeof body.name === "string" ? body.name.trim() : "";
            if (name.length < 2 || name.length > 80) {
                sendJson(response, 400, { error: "Ism-familiyani 2–80 belgi bilan kiriting." });
                return;
            }

            await deliverCertificate(request, response, name, 100);
        }).catch((error) => {
            if (!response.destroyed) sendJson(response, 400, { error: error.message });
        });
        return;
    }

    if ((requestPath === "/certificate-test" || requestPath === "/certificate-test.html")
        && !isCertificateTestEnabled()) {
        response.writeHead(404);
        response.end("Not found");
        return;
    }

    const relativePath = requestPath === "/"
        ? "index.html"
        : requestPath === "/certificate-test"
            ? "certificate-test.html"
            : requestPath.replace(/^\/+/, "");
    const filePath = path.resolve(root, relativePath);

    if (!filePath.startsWith(root)) {
        response.writeHead(403);
        response.end("Forbidden");
        return;
    }

    fs.readFile(filePath, (error, data) => {
        if (error) {
            response.writeHead(404);
            response.end("Not found");
            return;
        }
        response.writeHead(200, {
            "Content-Type": contentTypes[path.extname(filePath)] || "application/octet-stream"
        });
        response.end(data);
    });
}

const certPath = path.join(root, "cert.pem");
const keyPath = path.join(root, "key.pem");
const hosted = Boolean(process.env.PORT);

if (!hosted && fs.existsSync(certPath) && fs.existsSync(keyPath)) {
    https.createServer({
        cert: fs.readFileSync(certPath),
        key: fs.readFileSync(keyPath)
    }, handleRequest).listen(port, host, () => {
        console.log(`HTTPS lokal serveri: https://localhost:${port}`);
        const addresses = getLanIpv4Addresses();
        if (addresses.length) {
            addresses.forEach((address) => {
                console.log(`Telefon manzili: https://${address}:${port}`);
            });
        } else {
            console.log("Wi-Fi yoki Ethernet tarmog‘iga ulanmagan.");
        }
    });
} else {
    http.createServer(handleRequest).listen(port, host, () => {
        console.log(`HTTP serveri: http://localhost:${port}`);
        console.log(hosted ? "HTTPS himoyasini hosting ta’minlashi kerak." : "HTTPS sertifikati topilmadi.");
    });
}
