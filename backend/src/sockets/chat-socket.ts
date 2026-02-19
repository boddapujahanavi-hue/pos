import { Server, Socket } from "socket.io";
import { mapUser, unmapUser, sendToUser } from "./socket-utils";

export function chatSocket(io: Server, socket: Socket, Messages: any) {
  
  socket.on("register_user", (userId: number) => {
    mapUser(userId, socket.id);
    socket.broadcast.emit("user_online", userId);
  });

  socket.on("private_message", async (data) => {
    const { sender_id, receiver_id, message } = data;

    await Messages.create({ sender_id, receiver_id, message });
    
    sendToUser(receiver_id, "receive_private_message", {
      sender_id,
      receiver_id,
      message,
    });
  });

  socket.on("typing", ({ from, to }) => {
    sendToUser(to, "typing", from);
  });

  socket.on("stop_typing", ({ from, to }) => {
    sendToUser(to, "stop_typing", from);
  });

  socket.on("disconnect", () => {
    const userId = unmapUser(socket.id);
    if (userId) {
      io.emit("user_offline", userId);
    }
  });
}
