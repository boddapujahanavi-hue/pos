import connectDB from "../misc/db";
import { AppError } from "../apperror";
import { Request, Response, NextFunction } from "express";

// import { getIO } from "../socket-manager";
// import { onlineUsers, socketHandler } from "../sockets/socket";

import { sendToUser } from "../sockets/socket-utils";

export const placeOrder = async (req: Request, res: Response, next: NextFunction) => {
  const { Orders, OrderProducts, Customer, Products, Combo, ComboProduct, sequelize } = await connectDB();
  const transaction = await sequelize.transaction();
  const { items, customerData, ...orderData } = req.body;
  try {
    if (!Array.isArray(items) || items.length === 0) throw new AppError("Items array must contain", 400);

    const [customer, created] = await Customer.findOrCreate({
      where: { customer_name: customerData.customer_name, customer_phone: customerData.customer_phone },
      transaction,
    });

    const newOrder = await Orders.create(
      {
        ...orderData,
        customer_phone: customer.customer_phone,
        customer_name: customer.customer_name,
        user_id: orderData.user_id,
        branch_id: orderData.branch_id,
      },
      { transaction }
    );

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
        if (comboProduct.length === 0) {
          throw new AppError(`Combo with ID ${item.pr_id} has no products assigned`, 400);
        }
        const productIds = comboProduct.map((p) => p.pr_id);

        for (let productId of productIds) {
          // Defensive check: referenced product must exist
          const product = await Products.findOne({ where: { pr_id: productId }, transaction });
          if (!product) {
            throw new AppError(`Combo product with ID ${productId} does not exist`, 400);
          }
          const finalData: any = {
            ...orderItem,
            pr_id: productId,
          };

          console.log(finalData);

          await OrderProducts.create(finalData, { transaction });
        }
      } else {
        //Check if product exists
        const product = await Products.findOne({
          where: { pr_id: item.pr_id, branch_id: orderData.branch_id },
          transaction,
          lock: transaction.LOCK.UPDATE,
        });

        if (!product) {
          throw new AppError(`Product with ID ${item.pr_id} does not exist`, 400);
        }

        // if item category is product then do calculations
        if (product.category_id === 1) {
          const available = (product as any).quantity as number;

          //Check stock
          if (available < item.quantity) {
            throw new AppError(
              `Insufficient stock for product ${product.product_name}. Only ${available} available`,
              400
            );
          }

          // Safe decrement
          await Products.decrement("quantity", {
            by: item.quantity,
            where: { pr_id: item.pr_id, branch_id: orderData.branch_id },
            transaction,
          });
        }
        // create order product
        await OrderProducts.create(
          {
            order_id: newOrder.order_id,
            pr_id: item.pr_id,
            quantity: item.quantity,
            price: item.price,
            is_combo: item.is_combo || false,
          },
          { transaction }
        );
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
  } catch (e) {
    console.error(e);
    if (transaction) await transaction.rollback();
    next(e);
  }
};

export const fetchOrders = async (req: Request, res: Response, next: NextFunction) => {
  const { Orders, OrderProducts, Products, Combo, ComboProduct, sequelize } = await connectDB();
  const limit = parseInt((req.query.limit as string) || "10", 10);
  const page = parseInt((req.query.page as string) || "1", 10);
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
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const fetchOrderById = async (req: Request, res: Response, next: NextFunction) => {
  const { Orders, OrderProducts, Products, Combo, ComboProduct, sequelize } = await connectDB();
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
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const fetchCustomerOrders = async (req: Request, res: Response, next: NextFunction) => {
  const { Orders, OrderProducts, Products, ComboProduct, Combo, sequelize } = await connectDB();
  const { phone } = req.params;
  const limit = parseInt((req.query.limit as string) || "10", 10);
  const page = parseInt((req.query.page as string) || "1", 10);
  try {
    if (!phone) throw new AppError("phone number required", 400);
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
  } catch (e) {
    next(e);
  }
};
