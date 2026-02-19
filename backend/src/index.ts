import express, { Request, Response } from "express";
import cors from "cors";
import connectDB from "./misc/db";
import { globalErrorHandler } from "./middleware/global-error";
import { auth } from "./middleware/auth";
import http from "http";
import { Server } from "socket.io";
import { setIO } from "./socket-manager";

import { socketHandler } from "./sockets/socket";

import BranchRoute from "./routes/branch-route";
import UserRoute from "./routes/user-route";
import AuthRoute from "./routes/auth-route";
import CategoryRoute from "./routes/category-route";
import BrandRoute from "./routes/brand-route";
import ProductRoute from "./routes/product-route";
import ComboRoute from "./routes/combo-route";
import OrderRoute from "./routes/order-route";
import CusotmerRoute from "./routes/customer-route";

// bill app
import BillAppUserRoute from "./routes/bill-app-user-route";
import BillAppProductRoute from "./routes/bill-app-product-route";
import BillAppOrderRoute from "./routes/bill-app-order-route";

// sockets
import MessageRoute from "./routes/messages-route";

// otp service
import OtpRoute from "./routes/otp-service-route";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? Number(process.env.PORT) : 1538;

  const { Messages } = await connectDB();

  //middleware
  app.use(express.json());
  app.use(
    cors({
      origin: "*",
    })
  );

  // otp
  app.use(OtpRoute);

  // app bill routes
  app.use(BillAppUserRoute);
  app.use(BillAppProductRoute);
  app.use(BillAppOrderRoute);

  // sockets
  app.use(MessageRoute);

  app.use(AuthRoute); //this auth route must be at the top of all routes when using authorization, cause this is public route the rest all protected

  app.use(auth); // global protection

  app.use(BranchRoute);
  app.use(UserRoute);
  app.use(CategoryRoute);
  app.use(BrandRoute);
  app.use(ProductRoute);
  app.use(ComboRoute);
  app.use(OrderRoute);
  app.use(CusotmerRoute);

  // WebSocket Setup
  const server = http.createServer(app);
  const io = new Server(server, {
    cors: { origin: "*" },
  });

  // Pass io + models to socket module
  socketHandler(io, Messages);

  // test route
  app.get("/", async (req: Request, res: Response) => {
    try {
      await connectDB();
      console.log("Connection successful.");
      return res.status(200).json({ message: "API working fine!" });
    } catch (e) {
      return res.status(500).send("couldnt connect to database");
    }
  });

  // global error handler at bottom
  app.use(globalErrorHandler);

  // START SERVER with error handling (EADDRINUSE etc.)
  server.on("error", (err: any) => {
    if (err && err.code === "EADDRINUSE") {
      console.error(`Port ${PORT} is already in use.`);
      process.exit(1);
    }
    console.error("Server error:", err);
    process.exit(1);
  });

  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

startServer(); // run async server function
