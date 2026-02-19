import { Request, Response, NextFunction } from "express";
import { AppError } from "../apperror";
import jwt from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } from "../misc/keys";

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  let token = req.headers.authorization;

  if (!token || !token.startsWith("Bearer ")) throw new AppError("Unauthorized: No token provided", 401);

  token = token.split(" ")["1"];

  try {
    const decoded = jwt.verify(token, ACCESS_TOKEN_SECRET);
    (req as any).user = decoded; // attach user to req
    next();
  } catch (e) {
    throw new AppError("Invalid or expired token", 401);
  }
};
