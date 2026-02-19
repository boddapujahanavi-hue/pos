"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatSocket = chatSocket;
const socket_utils_1 = require("./socket-utils");
function chatSocket(io, socket, Messages) {
    socket.on("register_user", (userId) => {
        (0, socket_utils_1.mapUser)(userId, socket.id);
        socket.broadcast.emit("user_online", userId);
    });
    socket.on("private_message", async (data) => {
        const { sender_id, receiver_id, message } = data;
        await Messages.create({ sender_id, receiver_id, message });
        (0, socket_utils_1.sendToUser)(receiver_id, "receive_private_message", {
            sender_id,
            receiver_id,
            message,
        });
    });
    socket.on("typing", ({ from, to }) => {
        (0, socket_utils_1.sendToUser)(to, "typing", from);
    });
    socket.on("stop_typing", ({ from, to }) => {
        (0, socket_utils_1.sendToUser)(to, "stop_typing", from);
    });
    socket.on("disconnect", () => {
        const userId = (0, socket_utils_1.unmapUser)(socket.id);
        if (userId) {
            io.emit("user_offline", userId);
        }
    });
}
