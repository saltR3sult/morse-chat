const WebSocket = require("ws");

const PORT = process.env.PORT || 8080;

const wss = new WebSocket.Server({ port: PORT });

let lastMsg = "";

server.on("request", (req, res) => {
    if (req.url.startsWith("/send")) {
        const url = new URL(req.url, "http://x");

        lastMsg = url.searchParams.get("msg") || "";
        console.log("ESP MSG:", lastMsg);

        wss.clients.forEach(c => {
            if (c.readyState === 1) c.send(lastMsg);
        });

        res.end("OK");
    }

    if (req.url === "/get") {
        res.end(lastMsg);
    }
});

console.log("WebSocket server running on port " + PORT);
