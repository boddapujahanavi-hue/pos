import { Sequelize } from "sequelize";

import UsersModel from "../models/users-model";
import BranchModel from "../models/branch-model";
import BranchProductModel from "../models/branch-product-model";
import DummyBranchProductModel from "../models/dummy-branch-product-model";
import CategoryModel from "../models/category-model";
import BrandModel from "../models/brand-model";
import ProductModel from "../models/product-model";
import ComboModel from "../models/combo-model";
import ComboProductModel from "../models/combo-product-model";
import OrderModel from "../models/order-model";
import OrderProductsModel from "../models/order-products-model";
import CustomerModel from "../models/customer-model";

// bill app

import BillAppUsersModel from "../models/bill-app-user-model";
import BillAppProductsModel from "../models/bill-app-product-model";
import BillAppOrdersModel from "../models/bill-app-order-model";
import BillAppOrderProductsModel from "../models/bill-app-order-products-model";

// sockets
import MessageModel from "../models/sockets-message-model";

// associations
import setupAssociations from "../associations";

const sequelize = new Sequelize("pos", "root", "Batch@12", {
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

const Users = UsersModel(sequelize);
const Branch = BranchModel(sequelize);
const BranchProducts = BranchProductModel(sequelize);
const DummyBranchProducts = DummyBranchProductModel(sequelize);
const Category = CategoryModel(sequelize);
const Brands = BrandModel(sequelize);
const Products = ProductModel(sequelize);
const Combo = ComboModel(sequelize);
const ComboProduct = ComboProductModel(sequelize);
const Orders = OrderModel(sequelize);
const OrderProducts = OrderProductsModel(sequelize);
const Customer = CustomerModel(sequelize);

// bill app
const BillAppUsers = BillAppUsersModel(sequelize);
const BillAppProducts = BillAppProductsModel(sequelize);
const BillAppOrders = BillAppOrdersModel(sequelize);
const BillAppOrderProducts = BillAppOrderProductsModel(sequelize);

// sockets
const Messages = MessageModel(sequelize);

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

setupAssociations(Models);

let isConnected = false;

const connectDB = async () => {
  try {
    if (!isConnected) {
      await sequelize.authenticate();
      await sequelize.sync({ alter: true });   // 👈 ADD THIS LINE
      isConnected = true;
      console.log("✅ Database connected & tables synced.");
    } else {
      console.log("♻️ Reusing existing connection.");
    }
    return { sequelize, ...Models };
  } catch (error) {
    console.error("❌ Error while connecting to database", error);
    throw error;
  }
};

export default connectDB;
