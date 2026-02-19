import { Request, Response, NextFunction } from "express";
import connectDB from "../misc/db";
import { AppError } from "../apperror";

export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
  const { BillAppProducts } = await connectDB();

  try {
    await BillAppProducts.create(req.body);
    return res.status(201).json({ success: true, message: "Product created successfully" });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const fetchProducts = async (req: Request, res: Response, next: NextFunction) => {
  const { BillAppProducts } = await connectDB();

  try {
    const products = await BillAppProducts.findAll({});
    return res.status(200).json({
      success: true,
      data: products,
    });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const updateBillAppProduct = async (req: Request, res: Response, next: NextFunction) => {
  const { BillAppProducts } = await connectDB();
  const { pr_id } = req.params;
  try {
    const [updated] = await BillAppProducts.update(req.body, { where: { pr_id } });
    if (updated === 0) throw new AppError("Product not found", 404);
    return res.status(200).json({ success: true, message: "updated successfully" });
  } catch (e) {
    next(e);
  }
};
