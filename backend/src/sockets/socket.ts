import { Socket, Server } from "socket.io";
import { setSocketIO } from "./socket-utils";
import { chatSocket } from "./chat-socket";
import { notificationSocket } from "./notification-socket";
import { locationSocket } from "./location-socket";

export function socketHandler(io: Server, Messages: any) {
  setSocketIO(io); // make IO globally usable
  io.on("connection", (socket: Socket) => {
    // attach chat module
    chatSocket(io, socket, Messages);

    // attach notification module
    notificationSocket(io, socket);

    // attach location module
    locationSocket(io, socket);
  });
}
