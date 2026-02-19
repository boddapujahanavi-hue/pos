import { Server } from "socket.io";

let io: Server | null = null;

export function setIO(ioInstance: Server) {
  io = ioInstance;
}

export function getIO() {
  if (!io) {
    throw new Error("Socket IO not initialized!");
  }
  return io;
}
