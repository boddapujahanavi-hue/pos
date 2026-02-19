import connectDB from "../misc/db";
import { Request, Response, NextFunction } from "express";

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
  const { Category } = await connectDB();

  try {
    await Category.create(req.body);
    return res.status(201).json({ success: true });
  } catch (e) {
    next(e);
  }
};
