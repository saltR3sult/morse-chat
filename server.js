const WebSocket = require("ws");

const PORT = process.env.PORT || 8080;

const wss = new WebSocket.Server({ port: PORT });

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

console.log("WebSocket server running on port " + PORT);
