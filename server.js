const http = require("http");
const WebSocket = require("ws");

const server = http.createServer();

const wss = new WebSocket.Server({ server });

let clients = [];

wss.on("connection", (ws) => {
    clients.push(ws);
    console.log("Client connected");

    ws.on("message", (data) => {
        const msg = data.toString();
        console.log("Message:", msg);

        clients.forEach(c => {
            if (c.readyState === 1) {
                c.send(msg);
            }
        });
    });

    ws.on("close", () => {
        clients = clients.filter(c => c !== ws);
    });
});

server.listen(process.env.PORT || 8080, () => {
    console.log("Server running");
});
