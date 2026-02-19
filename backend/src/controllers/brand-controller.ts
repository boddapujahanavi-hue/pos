import { Request, Response, NextFunction } from "express";
import connectDB from "../misc/db";
import { AppError } from "../apperror";

export const createBrand = async (req: Request, res: Response, next: NextFunction) => {
  const { Brands } = await connectDB();
  const { brand_name } = req.body;
  try {
    const checkBrand = await Brands.findOne({ where: { brand_name } });
    if (checkBrand) throw new AppError("Brand already exist", 400);
    await Brands.create(req.body);
    return res.status(201).json({ message: "created successfully", success: true });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const fetchBrands = async (req: Request, res: Response, next: NextFunction) => {
  const { Brands } = await connectDB();
  const pageQuery = req.query.page as string | undefined;
  const limitQuery = req.query.limit as string | undefined;
  const isPaginationEnabled = pageQuery && limitQuery;
  const page = isPaginationEnabled ? parseInt(pageQuery, 10) : undefined;
  const limit = isPaginationEnabled ? parseInt(limitQuery, 10) : undefined;
  const offset = isPaginationEnabled && page && limit ? (page - 1) * limit : undefined;
  try {
    const brands = await Brands.findAndCountAll({
      ...(isPaginationEnabled && {
        limit,
        offset,
      }),
      order: [["created_at", "DESC"]],
    });
    return res.status(200).json({
      success: true,
      data: brands.rows,
      totalBrands: brands.count,
      currenPage: isPaginationEnabled ? page : null,
      totalPages: isPaginationEnabled ? Math.ceil(brands.count / (limit as number)) : 1,
    });
  } catch (e) {
    next(e);
  }
};

export const updateBrand = async (req: Request, res: Response, next: NextFunction) => {
  const { Brands } = await connectDB();
  const { brand_id } = req.params;
  try {
    const [updated] = await Brands.update(req.body, { where: { brand_id } });
    if (updated === 0) throw new AppError("Brand not found", 404);
    return res.status(200).json({ success: true, message: "Updated successfully" });
  } catch (e) {
    next(e);
  }
};
