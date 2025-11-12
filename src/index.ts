import { WebSocketServer, WebSocket } from "ws";
import ShortUniqueId from "short-unique-id";
const { randomUUID } = new ShortUniqueId({ length: 10 });

const wss = new WebSocketServer({ port: 8080 });

interface CustomWeb extends WebSocket {
  roomId?: string;
}

let count = 0;

wss.on("connection", (socket: CustomWeb) => {
  count++;
  console.log("users connected " + count);

  socket.on("message", (data) => {
    const ParsedData = JSON.parse(data.toString());

    if (ParsedData.type === "joinRoom") {
      let room = ParsedData.payload.roomId;
      if (room == null) {
        room = randomUUID();
        socket.roomId = room;
        socket.send("you are connected with roomId : " + room);
      } else {
        room = ParsedData.payload.roomId;
        socket.roomId = room;
        socket.send("you are connected with roomId : " + room);
      }
    } else if (ParsedData.type === "sendMessage") {
      wss.clients.forEach((s: CustomWeb) => {
        if (s.readyState === WebSocket.OPEN && s.roomId === socket.roomId) {
          s.send(ParsedData.payload.message);
        }
      });
    }
  });
});
