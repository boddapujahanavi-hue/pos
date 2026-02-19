"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationSocket = notificationSocket;
const socket_utils_1 = require("./socket-utils");
function notificationSocket(io, socket) {
    // Direct send notification (from client — test purpose)
    socket.on("send_notification", ({ to, title, message }) => {
        (0, socket_utils_1.sendToUser)(to, "notification", { title, message });
    });
}
