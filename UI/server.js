const { WebSocketServer } = require('ws');

// Create a server listening on port 8090
const wss = new WebSocketServer({ port: 8090 });

wss.on('connection', (ws) => {
  console.log('Client connected!');

  // Listen for messages from the client
  ws.on('message', (message) => {
    console.log(`Received: ${message}`);

    // Echo the message back to the client
    ws.send(`Server received: ${message}`);
  });

  ws.on('close', () => console.log('Client disconnected'));
});

console.log('WebSocket server is running on ws://localhost:8090');
