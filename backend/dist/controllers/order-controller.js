"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCustomerOrders = exports.fetchOrderById = exports.fetchOrders = exports.placeOrder = void 0;
const db_1 = __importDefault(require("../misc/db"));
const apperror_1 = require("../apperror");
const placeOrder = async (req, res, next) => {
    const { Orders, OrderProducts, Customer, Products, Combo, ComboProduct, sequelize } = await (0, db_1.default)();
    const transaction = await sequelize.transaction();
    const { items, customerData, ...orderData } = req.body;
    try {
        if (!Array.isArray(items) || items.length === 0)
            throw new apperror_1.AppError("Items array must contain", 400);
        const [customer, created] = await Customer.findOrCreate({
            where: { customer_name: customerData.customer_name, customer_phone: customerData.customer_phone },
            transaction,
        });
        const newOrder = await Orders.create({
            ...orderData,
            customer_phone: customer.customer_phone,
            customer_name: customer.customer_name,
            user_id: orderData.user_id,
            branch_id: orderData.branch_id,
        }, { transaction });
        for (const item of items) {
            const orderItem = {
                order_id: newOrder.order_id,
                is_combo: item.is_combo,
                price: item.price,
                quantity: item.quantity,
            };
            if (item.is_combo === true) {
                // recieving combo_id as product_id from the frontend if the item is from combo
                const comboProduct = await ComboProduct.findAll({ where: { combo_id: item.pr_id }, raw: true });
                const productIds = comboProduct.map((p) => p.pr_id);
                for (let productId of productIds) {
                    const finalData = {
                        ...orderItem,
                        pr_id: productId,
                    };
                    console.log(finalData);
                    await OrderProducts.create(finalData, { transaction });
                }
            }
            else {
                //Check if product exists
                const product = await Products.findOne({
                    where: { pr_id: item.pr_id, branch_id: orderData.branch_id },
                    transaction,
                    lock: transaction.LOCK.UPDATE,
                });
                if (!product) {
                    throw new apperror_1.AppError(`Product with ID ${item.pr_id} does not exist`, 400);
                }
                // if item category is product then do calculations
                if (product.category_id === 1) {
                    const available = product.quantity;
                    //Check stock
                    if (available < item.quantity) {
                        throw new apperror_1.AppError(`Insufficient stock for product ${product.product_name}. Only ${available} available`, 400);
                    }
                    // Safe decrement
                    await Products.decrement("quantity", {
                        by: item.quantity,
                        where: { pr_id: item.pr_id, branch_id: orderData.branch_id },
                        transaction,
                    });
                }
                // create order product
                await OrderProducts.create({
                    order_id: newOrder.order_id,
                    pr_id: item.pr_id,
                    quantity: item.quantity,
                    price: item.price,
                    is_combo: item.is_combo || false,
                }, { transaction });
            }
        }
        await transaction.commit();
        // ====== SEND REAL-TIME WEBSOCKET NOTIFICATION ======
        // sendToUser(newOrder.branch_id, "notification", {
        //   title: "New Order",
        //   message: `Order #${newOrder.order_id} placed`,
        //   order_id: newOrder.order_id,
        // });
        return res.status(201).json({ success: true, message: "Order placed successfully", data: newOrder.order_id });
    }
    catch (e) {
        console.error(e);
        if (transaction)
            await transaction.rollback();
        next(e);
    }
};
exports.placeOrder = placeOrder;
const fetchOrders = async (req, res, next) => {
    const { Orders, OrderProducts, Products, Combo, ComboProduct, sequelize } = await (0, db_1.default)();
    const limit = parseInt(req.query.limit || "10", 10);
    const page = parseInt(req.query.page || "1", 10);
    try {
        const offset = (page - 1) * limit;
        const orders = await Orders.findAndCountAll({
            include: [
                {
                    model: OrderProducts,
                    attributes: ["order_id", "quantity"],
                    include: [
                        // Load Product only when is_combo = false
                        {
                            model: Products,
                            required: false,
                            where: sequelize.where(sequelize.col("is_combo"), false),
                            // attributes: ["pr_id", "product_name", "discount_price", "barcode"],
                        },
                        // Load ComboProduct + Combo when is_combo = true
                        {
                            model: ComboProduct,
                            required: false,
                            where: sequelize.where(sequelize.col("is_combo"), true),
                            attributes: ["combo_id", "pr_id", "price"],
                            include: [
                                {
                                    model: Combo,
                                    required: false,
                                    attributes: ["combo_name", "combo_gst", "combo_price"],
                                },
                            ],
                        },
                    ],
                },
            ],
            offset: page === 0 ? undefined : offset,
            limit: page === 0 ? undefined : limit,
            distinct: true,
            order: [["created_at", "DESC"]],
        });
        return res.status(200).json({
            success: true,
            data: orders.rows,
            currenPage: page,
            totalOrders: orders.count,
            totalPages: Math.ceil(orders.count / limit),
        });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.fetchOrders = fetchOrders;
const fetchOrderById = async (req, res, next) => {
    const { Orders, OrderProducts, Products, Combo, ComboProduct, sequelize } = await (0, db_1.default)();
    const { order_id } = req.params;
    try {
        const order = await Orders.findOne({
            where: { order_id },
            include: [
                {
                    model: OrderProducts,
                    attributes: ["order_id", "quantity"],
                    include: [
                        // Load Product only when is_combo = false
                        {
                            model: Products,
                            required: false,
                            where: sequelize.where(sequelize.col("is_combo"), false),
                            attributes: ["pr_id", "product_name", "discount_price", "gst"],
                        },
                        // Load ComboProduct + Combo when is_combo = true
                        {
                            model: ComboProduct,
                            required: false,
                            where: sequelize.where(sequelize.col("is_combo"), true),
                            attributes: ["combo_id", "pr_id", "price"],
                            include: [
                                {
                                    model: Combo,
                                    required: false,
                                    attributes: ["combo_name", "combo_gst", "combo_price"],
                                },
                            ],
                        },
                    ],
                },
            ],
        });
        return res.status(200).json({
            success: true,
            data: order,
        });
    }
    catch (e) {
        console.error(e);
        next(e);
    }
};
exports.fetchOrderById = fetchOrderById;
const fetchCustomerOrders = async (req, res, next) => {
    const { Orders, OrderProducts, Products, ComboProduct, Combo, sequelize } = await (0, db_1.default)();
    const { phone } = req.params;
    const limit = parseInt(req.query.limit || "10", 10);
    const page = parseInt(req.query.page || "1", 10);
    try {
        if (!phone)
            throw new apperror_1.AppError("phone number required", 400);
        const offset = (page - 1) * limit;
        const orders = await Orders.findAndCountAll({
            where: { customer_phone: phone },
            include: [
                {
                    model: OrderProducts,
                    attributes: { exclude: ["is_combo", "op_id", "order_id"] },
                    // include: [{ model: Products, attributes: ["product_name", "mrp_price", "discount_price", "category_id"] }],
                    include: [
                        // Load Product only when is_combo = false
                        {
                            model: Products,
                            required: false,
                            where: sequelize.where(sequelize.col("is_combo"), false),
                            // attributes: ["pr_id", "product_name", "discount_price", "barcode"],
                        },
                        // Load ComboProduct + Combo when is_combo = true
                        {
                            model: ComboProduct,
                            required: false,
                            where: sequelize.where(sequelize.col("is_combo"), true),
                            attributes: ["combo_id", "pr_id", "price"],
                            include: [
                                {
                                    model: Combo,
                                    required: false,
                                    attributes: ["combo_name", "combo_gst", "combo_price"],
                                },
                            ],
                        },
                    ],
                },
            ],
            offset: page === 0 ? undefined : offset,
            limit: page === 0 ? undefined : limit,
            distinct: true,
            order: [["created_at", "DESC"]],
        });
        return res.status(200).json({
            success: true,
            data: orders.rows,
            currenPage: page,
            totalOrders: orders.count,
            totalPages: Math.ceil(orders.count / limit),
        });
    }
    catch (e) {
        next(e);
    }
};
exports.fetchCustomerOrders = fetchCustomerOrders;
