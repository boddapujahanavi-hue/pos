import { Request, Response, NextFunction } from "express";
import connectDB from "../misc/db";
import { AppError } from "../apperror";
import { Op } from "sequelize";

export const createBranch = async (req: Request, res: Response, next: NextFunction) => {
  const { Branch } = await connectDB();
  // whitelist expected fields from the request body
  const { name, phone, email, address } = req.body;
  try {
    // log incoming body for debugging (remove or lower verbosity in production)
    console.log("createBranch body:", { name, phone, email, address });

    // basic required-field validation
    if (!name || !phone || !email) {
      throw new AppError("Missing required fields: name, phone, email", 400);
    }
    const existing = await Branch.findOne({
      where: {
        [Op.or]: [{ phone }, { email }],
      },
    });
    if (existing) throw new AppError("Phone/Email already in use", 400);

    // create using only whitelisted fields (include required `status` to satisfy TS types)
    const newBranch = await Branch.create({ name, phone, email, address, status: true });

    return res.status(201).json({ message: "Branch created successfully", success: true, data: newBranch });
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
