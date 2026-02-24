import { WebSocketServer } from "ws";


const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws) => {
  console.log("Client connected");
ws.on("message", (message) => {
  const parsed = JSON.parse(message.toString());

  if (parsed.id) {
    console.log("Client already exists: " + parsed.id);
    ws.send(JSON.stringify({
      id: parsed.id,
      data: "Welcome back " + parsed.id
    }));
  } else {
    ws.id = crypto.randomUUID();
    ws.send(JSON.stringify({
      id: ws.id,
      data: "Welcome " + ws.id
    }));
  }
});

  ws.on("close", () => {
    console.log("Client disconnected");
  });
});

console.log("WebSocket server is running on ws://localhost:8080");