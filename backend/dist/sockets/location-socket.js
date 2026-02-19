"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activeRides = void 0;
exports.locationSocket = locationSocket;
const socket_utils_1 = require("./socket-utils");
exports.activeRides = {};
// ride_id → passenger_id
function locationSocket(io, socket) {
    socket.on("start_ride", ({ ride_id, passenger_id }) => {
        exports.activeRides[ride_id] = passenger_id;
    });
    socket.on("driver_location", ({ ride_id, driver_id, lat, lng }) => {
        const passengerId = exports.activeRides[ride_id];
        if (passengerId) {
            (0, socket_utils_1.sendToUser)(passengerId, "live_location", { driver_id, lat, lng });
        }
    });
    socket.on("end_ride", ({ ride_id }) => {
        delete exports.activeRides[ride_id];
    });
}
