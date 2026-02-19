import { Request, Response, NextFunction } from "express";
import connectDB from "../misc/db";
import { AppError } from "../apperror";
import bcrypt from "bcrypt";
import { Op, fn, col, where } from "sequelize";

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  const { Users } = await connectDB();
  const { email, password } = req.body;
  try {
    const isExist = await Users.findOne({ where: { email } });
    if (isExist) throw new AppError("Email already exist", 400);

    //hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    req.body.password = hashedPassword;

    await Users.create(req.body);

    return res.status(201).json({ message: "user created successfully", success: true });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const changePassword = async (req: Request, res: Response, next: NextFunction) => {
  const { Users } = await connectDB();
  const { user_id } = req.params;
  let { password } = req.body;

  try {
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const [updated] = await Users.update({ password: hashPassword }, { where: { user_id } });
    if (updated === 0) throw new AppError("User not found", 404);
    return res.status(200).json({ success: true, message: "Password changed successfully" });
  } catch (e) {
    next(e);
  }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  const { Users } = await connectDB();
  const { user_id } = req.params;
  try {
    const [updated] = await Users.update(req.body, { where: { user_id } });
    if (updated === 0) throw new AppError("User not found", 404);
    return res.status(200).json({ success: true, message: "Updated successfully" });
  } catch (e) {
    next(e);
  }
};

export const fetchUsers = async (req: Request, res: Response, next: NextFunction) => {
  const { Users, Branch } = await connectDB();
  const limit = parseInt((req.query.limit as string) || "10", 10);
  const page = parseInt((req.query.page as string) || "1", 10);
  try {
    const offset = (page - 1) * limit;

    const users = await Users.findAndCountAll({
      include: [
        {
          model: Branch,
        },
      ],
      offset: page === 0 ? undefined : offset,
      limit: page === 0 ? undefined : limit,
      order: [["created_at", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: users.rows,
      currenPage: page,
      totalUsers: users.count,
      totalPages: Math.ceil(users.count / limit),
    });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const getDashboardStats = async (req: Request, res: Response, next: NextFunction) => {
  const { Orders, Customer, Products, sequelize } = await connectDB();
  const { branch_id } = req.params;
  try {
    const [
      totalOrders,
      totalSales,
      totalCustomers,
      totalProducts,
      lowStockProducts,
      outOfStockProducts,
      todaySales,
      weekSales,
      monthSales,
    ] = await Promise.all([
      // orders count
      await Orders.count({ where: { branch_id } }),
      // total sales
      await Orders.sum("total_amount", { where: { branch_id } }),
      // customer count
      await Customer.count(),
      // products count
      await Products.count({ where: { branch_id } }),
      // low stock products count
      await Products.count({
        where: { branch_id, [Op.and]: sequelize.literal("quantity <= qty_alert") },
      }),
      // out of stock products count
      await Products.count({
        where: {
          branch_id,
          quantity: {
            [Op.eq]: 0,
          },
        },
      }),

      // today sales
      await Orders.sum("total_amount", {
        where: { branch_id, [Op.and]: where(fn("DATE", col("order_date")), fn("CURDATE")) },
      }),
      // weekly sales
      await Orders.sum("total_amount", {
        where: { branch_id, [Op.and]: where(fn("YEARWEEK", col("order_date")), fn("YEARWEEK", fn("CURDATE"))) },
      }),

      // monthly sales
      await Orders.sum("total_amount", {
        where: { branch_id, [Op.and]: where(fn("MONTH", col("order_date")), fn("MONTH", fn("CURDATE"))) },
      }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalOrders,
        totalSales,
        totalCustomers,
        totalProducts,
        lowStockProducts,
        outOfStockProducts,
        todaySales,
        weekSales,
        monthSales,
      },
    });
  } catch (e) {
    next(e);
  }
};
