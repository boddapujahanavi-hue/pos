import { Server } from "socket.io";

let io: Server;
export const onlineUsers: Record<number, string> = {};

export function setSocketIO(ioInstance: Server) {
  io = ioInstance;
}

export function getIO() {
  return io;
}

export function mapUser(userId: number, socketId: string) {
  onlineUsers[userId] = socketId;
}

export function unmapUser(socketId: string) {
  for (const id in onlineUsers) {
    if (onlineUsers[id] === socketId) {
      delete onlineUsers[id];
      return Number(id);
    }
  }
  return null;
}

export function sendToUser(userId: number, event: string, payload: any) {
  const socketId = onlineUsers[userId];
  if (socketId) {
    io.to(socketId).emit(event, payload);
  }
}
