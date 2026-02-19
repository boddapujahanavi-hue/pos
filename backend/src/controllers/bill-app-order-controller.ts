import connectDB from "../misc/db";
import { AppError } from "../apperror";
import { Request, Response, NextFunction } from "express";
import { Op } from "sequelize";

export const placeOrderForBillApp = async (req: Request, res: Response, next: NextFunction) => {
  const { BillAppOrders, BillAppOrderProducts, sequelize } = await connectDB();
  const transaction = await sequelize.transaction();
  const { items, ...orderData } = req.body;

  try {
    if (!Array.isArray(items) || items.length === 0) throw new AppError("Items array must contain", 400);

    const newOrder = await BillAppOrders.create(
      {
        ...orderData,
        user_id: orderData.user_id,
      },
      { transaction }
    );

    for (const item of items) {
      // create order product
      await BillAppOrderProducts.create(
        {
          order_id: newOrder.order_id,
          pr_id: item.pr_id,
          quantity: item.quantity,
          price: item.price,
        },
        { transaction }
      );
    }

    await transaction.commit();

    return res.status(201).json({ success: true, message: "Order placed successfully", data: newOrder });
  } catch (e) {
    console.error(e);
    if (transaction) await transaction.rollback();
    next(e);
  }
};

export const fetchBillAppOrders = async (req: Request, res: Response, next: NextFunction) => {
  const { BillAppOrders, BillAppOrderProducts, BillAppProducts } = await connectDB();
  const limit = parseInt((req.query.limit as string) || "10", 10);
  const page = parseInt((req.query.page as string) || "1", 10);
  const { startDate, endDate, user_id } = req.body;
  try {
    const offset = (page - 1) * limit;

    // dynamic where condition
    let whereClause: any = { user_id };

    // If date range is provided, add it to the where condition
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      // Force times to full-day range
      const normalizedStart = new Date(start.setHours(0, 0, 0, 0));
      const normalizedEnd = new Date(end.setHours(23, 59, 59, 999));

      whereClause.created_at = {
        [Op.between]: [normalizedStart, normalizedEnd],
      };
    }

    const orders = await BillAppOrders.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: BillAppOrderProducts,
          attributes: ["order_id", "quantity", "price"],
          include: [
            {
              model: BillAppProducts,
              required: false,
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
