import connectDB from "../misc/db";
import { Request, Response, NextFunction } from "express";
import { AppError } from "../apperror";
import { Op } from "sequelize";

export const fetchCustomers = async (req: Request, res: Response, next: NextFunction) => {
  const { Customer } = await connectDB();
  const limit = parseInt((req.query.limit as string) || "10", 10);
  const page = parseInt((req.query.page as string) || "1", 10);
  try {
    const offset = (page - 1) * limit;

    const customers = await Customer.findAndCountAll({
      offset: page === 0 ? undefined : offset,
      limit: page === 0 ? undefined : limit,
      order: [["created_at", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: customers.rows,
      currenPage: page,
      totalUsers: customers.count,
      totalPages: Math.ceil(customers.count / limit),
    });
  } catch (e) {
    next(e);
  }
};

export const searchCustomer = async (req: Request, res: Response, next: NextFunction) => {
  const { Customer } = await connectDB();
  const { search } = req.query;

  try {
    if (!search) throw new AppError("Search parameter is required", 400);

    const customers = await Customer.findAll({
      where: {
        [Op.or]: [{ customer_phone: { [Op.like]: `%${search}%` } }],
      },
      raw: true,
      nest: false,
    });
    return res.status(200).json({
      data: customers,
    });
  } catch (e) {
    next(e);
  }
};
