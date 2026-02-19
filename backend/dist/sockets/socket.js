"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.socketHandler = socketHandler;
const socket_utils_1 = require("./socket-utils");
const chat_socket_1 = require("./chat-socket");
const notification_socket_1 = require("./notification-socket");
const location_socket_1 = require("./location-socket");
function socketHandler(io, Messages) {
    (0, socket_utils_1.setSocketIO)(io); // make IO globally usable
    io.on("connection", (socket) => {
        // attach chat module
        (0, chat_socket_1.chatSocket)(io, socket, Messages);
        // attach notification module
        (0, notification_socket_1.notificationSocket)(io, socket);
        // attach location module
        (0, location_socket_1.locationSocket)(io, socket);
    });
}
