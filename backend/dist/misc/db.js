"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const users_model_1 = __importDefault(require("../models/users-model"));
const branch_model_1 = __importDefault(require("../models/branch-model"));
const branch_product_model_1 = __importDefault(require("../models/branch-product-model"));
const dummy_branch_product_model_1 = __importDefault(require("../models/dummy-branch-product-model"));
const category_model_1 = __importDefault(require("../models/category-model"));
const brand_model_1 = __importDefault(require("../models/brand-model"));
const product_model_1 = __importDefault(require("../models/product-model"));
const combo_model_1 = __importDefault(require("../models/combo-model"));
const combo_product_model_1 = __importDefault(require("../models/combo-product-model"));
const order_model_1 = __importDefault(require("../models/order-model"));
const order_products_model_1 = __importDefault(require("../models/order-products-model"));
const customer_model_1 = __importDefault(require("../models/customer-model"));
// bill app
const bill_app_user_model_1 = __importDefault(require("../models/bill-app-user-model"));
const bill_app_product_model_1 = __importDefault(require("../models/bill-app-product-model"));
const bill_app_order_model_1 = __importDefault(require("../models/bill-app-order-model"));
const bill_app_order_products_model_1 = __importDefault(require("../models/bill-app-order-products-model"));
// sockets
const sockets_message_model_1 = __importDefault(require("../models/sockets-message-model"));
// associations
const associations_1 = __importDefault(require("../associations"));
const sequelize = new sequelize_1.Sequelize("pos", "root", "Batch@12", {
    dialect: "mysql",
    host: "localhost",
    port: 3306,
    logging: false,
    // timezone: "+05:30",
    pool: {
        max: 30,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
});
const Users = (0, users_model_1.default)(sequelize);
const Branch = (0, branch_model_1.default)(sequelize);
const BranchProducts = (0, branch_product_model_1.default)(sequelize);
const DummyBranchProducts = (0, dummy_branch_product_model_1.default)(sequelize);
const Category = (0, category_model_1.default)(sequelize);
const Brands = (0, brand_model_1.default)(sequelize);
const Products = (0, product_model_1.default)(sequelize);
const Combo = (0, combo_model_1.default)(sequelize);
const ComboProduct = (0, combo_product_model_1.default)(sequelize);
const Orders = (0, order_model_1.default)(sequelize);
const OrderProducts = (0, order_products_model_1.default)(sequelize);
const Customer = (0, customer_model_1.default)(sequelize);
// bill app
const BillAppUsers = (0, bill_app_user_model_1.default)(sequelize);
const BillAppProducts = (0, bill_app_product_model_1.default)(sequelize);
const BillAppOrders = (0, bill_app_order_model_1.default)(sequelize);
const BillAppOrderProducts = (0, bill_app_order_products_model_1.default)(sequelize);
// sockets
const Messages = (0, sockets_message_model_1.default)(sequelize);
const Models = {
    Users,
    Branch,
    BranchProducts,
    DummyBranchProducts,
    Category,
    Brands,
    Products,
    Combo,
    ComboProduct,
    Orders,
    OrderProducts,
    Customer,
    // bill app
    BillAppUsers,
    BillAppProducts,
    BillAppOrders,
    BillAppOrderProducts,
    // sockets
    Messages,
};
(0, associations_1.default)(Models);
let isConnected = false;
const connectDB = async () => {
    try {
        if (!isConnected) {
            await sequelize.authenticate();
            await sequelize.sync({ alter: true }); // 👈 ADD THIS LINE
            isConnected = true;
            console.log("✅ Database connected & tables synced.");
        }
        else {
            console.log("♻️ Reusing existing connection.");
        }
        return { sequelize, ...Models };
    }
    catch (error) {
        console.error("❌ Error while connecting to database", error);
        throw error;
    }
};
exports.default = connectDB;
