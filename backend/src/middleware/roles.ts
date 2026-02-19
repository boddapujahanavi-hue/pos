import { Request, Response, NextFunction } from "express";
import { AppError } from "../apperror";

export const allowRoles =
  (...roles: string[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;

    if (!roles.includes(user.role)) throw new AppError("Forbidden: Not allowed", 403);
    next();
  };
