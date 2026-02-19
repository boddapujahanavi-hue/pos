import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import connectDB from "../misc/db";
import { Request, Response, NextFunction } from "express";
import { AppError } from "../apperror";
import { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } from "../misc/keys";

export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  const { Users, Branch } = await connectDB();
  const { email, password } = req.body;
  try {
    const user = await Users.findOne({
      where: { email, status: true },
      include: {
        model: Branch,
      },
    });
    if (!user) throw new AppError("User not found", 404);

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) throw new AppError("invalid credentilas", 401);

    await user.update({ last_login: new Date() });

    let payload = {
      user_id: user.user_id,
      email: user.email,
      role: user.role,
    };

    const accessToken = jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
    const refreshToken = jwt.sign(payload, REFRESH_TOKEN_SECRET, { expiresIn: "7d" });

    return res.status(200).json({ message: "Login successful", success: true, accessToken, refreshToken, user: user });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
  const { refreshToken } = req.body;
  try {
    if (!refreshToken) throw new AppError("Refresh token missing", 401);

    const decoded = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET) as jwt.JwtPayload; // if jwt.JwtPayload not works remove this and try below if condition

    // if (typeof decoded === "string") throw new AppError("Invalid refresh token", 401);

    const payload = {
      user_id: decoded.user_id,
      email: decoded.email,
      role: decoded.role,
    };

    const newAccessToken = jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
    return res.status(200).json({ accessToken: newAccessToken });
  } catch (e) {
    next(e);
  }
};
