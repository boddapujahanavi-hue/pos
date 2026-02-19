import { Server, Socket } from "socket.io";
import { sendToUser } from "./socket-utils";

export function notificationSocket(io: Server, socket: Socket) {
  // Direct send notification (from client — test purpose)
  socket.on("send_notification", ({ to, title, message }) => {
    sendToUser(to, "notification", { title, message });
  });
}
