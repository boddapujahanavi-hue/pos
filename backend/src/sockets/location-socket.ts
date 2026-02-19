import { Server, Socket } from "socket.io";
import { sendToUser } from "./socket-utils";

export const activeRides: Record<number, number> = {};
// ride_id → passenger_id

export function locationSocket(io: Server, socket: Socket) {
  socket.on("start_ride", ({ ride_id, passenger_id }) => {
    activeRides[ride_id] = passenger_id;
  });

  socket.on("driver_location", ({ ride_id, driver_id, lat, lng }) => {
    const passengerId = activeRides[ride_id];

    if (passengerId) {
      sendToUser(passengerId, "live_location", { driver_id, lat, lng });
    }
  });

  socket.on("end_ride", ({ ride_id }) => {
    delete activeRides[ride_id];
  });
}
