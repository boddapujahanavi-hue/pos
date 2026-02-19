"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const db_1 = __importDefault(require("./misc/db"));
const global_error_1 = require("./middleware/global-error");
const auth_1 = require("./middleware/auth");
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const socket_1 = require("./sockets/socket");
const branch_route_1 = __importDefault(require("./routes/branch-route"));
const user_route_1 = __importDefault(require("./routes/user-route"));
const auth_route_1 = __importDefault(require("./routes/auth-route"));
const category_route_1 = __importDefault(require("./routes/category-route"));
const brand_route_1 = __importDefault(require("./routes/brand-route"));
const product_route_1 = __importDefault(require("./routes/product-route"));
const combo_route_1 = __importDefault(require("./routes/combo-route"));
const order_route_1 = __importDefault(require("./routes/order-route"));
const customer_route_1 = __importDefault(require("./routes/customer-route"));
// bill app
const bill_app_user_route_1 = __importDefault(require("./routes/bill-app-user-route"));
const bill_app_product_route_1 = __importDefault(require("./routes/bill-app-product-route"));
const bill_app_order_route_1 = __importDefault(require("./routes/bill-app-order-route"));
// sockets
const messages_route_1 = __importDefault(require("./routes/messages-route"));
// otp service
const otp_service_route_1 = __importDefault(require("./routes/otp-service-route"));
async function startServer() {
    const app = (0, express_1.default)();
    const PORT = process.env.PORT ? Number(process.env.PORT) : 1538;
    const { Messages } = await (0, db_1.default)();
    //middleware
    app.use(express_1.default.json());
    app.use((0, cors_1.default)({
        origin: "*",
    }));
    // otp
    app.use(otp_service_route_1.default);
    // app bill routes
    app.use(bill_app_user_route_1.default);
    app.use(bill_app_product_route_1.default);
    app.use(bill_app_order_route_1.default);
    // sockets
    app.use(messages_route_1.default);
    app.use(auth_route_1.default); //this auth route must be at the top of all routes when using authorization, cause this is public route the rest all protected
    app.use(auth_1.auth); // global protection
    app.use(branch_route_1.default);
    app.use(user_route_1.default);
    app.use(category_route_1.default);
    app.use(brand_route_1.default);
    app.use(product_route_1.default);
    app.use(combo_route_1.default);
    app.use(order_route_1.default);
    app.use(customer_route_1.default);
    // WebSocket Setup
    const server = http_1.default.createServer(app);
    const io = new socket_io_1.Server(server, {
        cors: { origin: "*" },
    });
    // Pass io + models to socket module
    (0, socket_1.socketHandler)(io, Messages);
    // test route
    app.get("/", async (req, res) => {
        try {
            await (0, db_1.default)();
            console.log("Connection successful.");
            return res.status(200).json({ message: "API working fine!" });
        }
        catch (e) {
            return res.status(500).send("couldnt connect to database");
        }
    });
    // global error handler at bottom
    app.use(global_error_1.globalErrorHandler);
    // START SERVER with error handling (EADDRINUSE etc.)
    server.on("error", (err) => {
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
