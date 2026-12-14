const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const os = require("os");

const port = Number(process.env.PORT || 8000);
const host = "0.0.0.0";
const root = __dirname;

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

function readJson(request) {
    return new Promise((resolve, reject) => {
        let body = "";
        request.on("data", (chunk) => {
            body += chunk;
            if (body.length > 10000) reject(new Error("Request too large"));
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

function handleRequest(request, response) {
    const requestPath = decodeURIComponent((request.url || "/").split("?")[0]);

    if (request.method === "POST" && requestPath === "/api/payment/create") {
        readJson(request).then((body) => {
            const amount = Number(body.amount);
            if (!Number.isFinite(amount) || amount < 100000) {
                sendJson(response, 400, { error: "Invalid amount" });
                return;
            }

            const merchantId = process.env.PAYME_MERCHANT_ID;
            if (!merchantId) {
                sendJson(response, 503, {
                    error: "PAYME_MERCHANT_ID is not configured",
                    demo: true
                });
                return;
            }

            const orderId = `rq-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
            const params = Buffer.from(
                `m=${merchantId};ac.order_id=${orderId};a=${amount * 100};c=${encodeURIComponent(`${process.env.APP_URL || "https://localhost:8000"}/payment/result`)}`
            ).toString("base64");
            sendJson(response, 200, {
                checkoutUrl: `https://checkout.paycom.uz/${params}`
            });
        }).catch((error) => sendJson(response, 400, { error: error.message }));
        return;
    }

    if (request.method === "GET" && requestPath === "/api/payment/status") {
        sendJson(response, 200, { paid: false, demo: true });
        return;
    }

    if (request.method === "POST" && requestPath === "/api/payout/request") {
        readJson(request).then((body) => {
            const amount = Number(body.amount);
            if (!Number.isFinite(amount) || amount < 50000) {
                sendJson(response, 400, { error: "Minimum summa 50 000 so‘m" });
                return;
            }

            if (!process.env.PAYME_MERCHANT_ID || !process.env.PAYME_SECRET) {
                sendJson(response, 503, {
                    error: "Payme hisob va payout kalitlari ulanmagan"
                });
                return;
            }

            sendJson(response, 200, {
                message: "Payout tekshiruvga yuborildi"
            });
        }).catch((error) => sendJson(response, 400, { error: error.message }));
        return;
    }

    if (requestPath === "/api/payme/callback") {
        sendJson(response, 503, {
            error: "Payme callback credentials and transaction validation are not configured"
        });
        return;
    }
    const relativePath = requestPath === "/" ? "index.html" : requestPath.replace(/^\/+/, "");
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

if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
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
        console.log("HTTPS sertifikati topilmadi.");
    });
}
