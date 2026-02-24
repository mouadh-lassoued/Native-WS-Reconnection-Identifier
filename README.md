# Native-WS-Reconnection-Identifier

A small Node.js project demonstrating **native WebSocket connections** with:

- Reconnection handling
- Client identity management
- JSON message exchange

No extra libraries on the WebSocket layer—just `ws` and plain JavaScript.

---

## Features

- Native WebSocket server using [`ws`](https://www.npmjs.com/package/ws)
- Assigns a unique ID to each client
- Recognizes returning clients on reconnect
- Simple JSON-based message protocol
- Minimal frontend for testing connections, sending messages, and disconnecting

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/Native-WS-Reconnection-Identifier.git
cd Native-WS-Reconnection-Identifier
