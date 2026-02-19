"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onlineUsers = void 0;
exports.setSocketIO = setSocketIO;
exports.getIO = getIO;
exports.mapUser = mapUser;
exports.unmapUser = unmapUser;
exports.sendToUser = sendToUser;
let io;
exports.onlineUsers = {};
function setSocketIO(ioInstance) {
    io = ioInstance;
}
function getIO() {
    return io;
}
function mapUser(userId, socketId) {
    exports.onlineUsers[userId] = socketId;
}
function unmapUser(socketId) {
    for (const id in exports.onlineUsers) {
        if (exports.onlineUsers[id] === socketId) {
            delete exports.onlineUsers[id];
            return Number(id);
        }
    }
    return null;
}
function sendToUser(userId, event, payload) {
    const socketId = exports.onlineUsers[userId];
    if (socketId) {
        io.to(socketId).emit(event, payload);
    }
}
