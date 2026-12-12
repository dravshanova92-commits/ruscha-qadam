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
    ".svg": "image/svg+xml"
};

function handleRequest(request, response) {
    const requestPath = decodeURIComponent((request.url || "/").split("?")[0]);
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
