import { Request, Response, NextFunction } from "express";
import connectDB from "../misc/db";
import { AppError } from "../apperror";
import { Op } from "sequelize";

export const createBranch = async (req: Request, res: Response, next: NextFunction) => {
  const { Branch } = await connectDB();
  const { phone, email } = req.body;
  try {
    const existing = await Branch.findOne({
      where: {
        [Op.or]: [{ phone }, { email }],
      },
    });
    if (existing) throw new AppError("Phone/Email already in use", 400);

    await Branch.create(req.body);

    return res.status(201).json({ message: "Branch created successfully", success: true });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const fetchBranchs = async (req: Request, res: Response, next: NextFunction) => {
  const { Branch } = await connectDB();
  try {
    const branchs = await Branch.findAll();
    return res.status(200).json({ data: branchs, success: true });
  } catch (e) {
    next(e);
  }
};

export const updateBranch = async (req: Request, res: Response, next: NextFunction) => {
  const { Branch } = await connectDB();
  const { branch_id } = req.params;
  try {
    const [updated] = await Branch.update(req.body, { where: { branch_id } });
    if (updated === 0) throw new AppError("Branch not found", 404);
    return res.status(200).json({ success: true, message: "Updated successfully" });
  } catch (e) {
    next(e);
  }
};
