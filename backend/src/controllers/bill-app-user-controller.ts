import { Request, Response, NextFunction } from "express";
import connectDB from "../misc/db";
import { AppError } from "../apperror";
import { Op, where, fn, col } from "sequelize";

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  const { BillAppUsers } = await connectDB();
  const { phone } = req.body;
  try {
    const isExist = await BillAppUsers.findOne({ where: { phone } });
    if (isExist) throw new AppError("phone already exist", 400);

    await BillAppUsers.create(req.body);

    return res.status(201).json({ message: "user created successfully", success: true });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  const { BillAppUsers } = await connectDB();
  const { phone, password } = req.body;

  try {
    const user = await BillAppUsers.findOne({
      where: { phone, password, status: true },
    });
    if (!user) throw new AppError("User not found", 404);

    return res.status(200).json({ message: "Login successful", success: true, user: user });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const fetchUserDetails = async (req: Request, res: Response, next: NextFunction) => {
  const { BillAppUsers } = await connectDB();
  const { user_id } = req.params;
  // normalize user_id to a single string (req.params can be string | string[])
  const id = Array.isArray(user_id) ? user_id[0] : user_id;
  try {
    if (!id) throw new AppError("User id missing", 400);
    const user = await BillAppUsers.findByPk(id);
    if (!user) throw new AppError("User not found", 404);

    return res.status(200).json({ success: true, user: user });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const dashBoardStats = async (req: Request, res: Response, next: NextFunction) => {
  const { BillAppOrders } = await connectDB();
  const { user_id } = req.params;
  // normalize user_id to a single string (req.params can be string | string[])
  const id = Array.isArray(user_id) ? user_id[0] : user_id;
  try {
    if (!id) throw new AppError("User id missing", 400);
    const [totalSales, todaySales, weeklySales, monthlySales] = await Promise.all([
      //total sales
      await BillAppOrders.sum("total_amount", { where: { user_id: id } }),
      //today sales
      await BillAppOrders.sum("total_amount", {
        where: { user_id: id, [Op.and]: where(fn("DATE", col("order_date")), fn("CURDATE")) },
      }),

      // weekly sales
      await BillAppOrders.sum("total_amount", {
        where: { user_id: id, [Op.and]: where(fn("YEARWEEK", col("order_date")), fn("YEARWEEK", fn("CURDATE"))) },
      }),

      // monthly sales
      await BillAppOrders.sum("total_amount", {
        where: { user_id: id, [Op.and]: where(fn("MONTH", col("order_date")), fn("MONTH", fn("CURDATE"))) },
      }),
    ]);
    return res.status(200).json({
      success: true,
      data: {
        totalSales,
        todaySales,
        weeklySales,
        monthlySales,
      },
    });
  } catch (e) {
    next(e);
  }
};
