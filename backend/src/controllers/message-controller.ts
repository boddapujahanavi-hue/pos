import { Request, Response, NextFunction } from "express";
import connectDB from "../misc/db";
import { Op } from "sequelize";

export const fetchChatHistory = async (req: Request, res: Response, next: NextFunction) => {
  const { Messages } = await connectDB();
  const { sender_id, receiver_id } = req.params;
  const page = parseInt((req.query.page as string) || "1", 10);
  const limit = parseInt((req.query.limit as string) || "10", 10);
  try {
    const offset = (page - 1) * limit;
    const messages = await Messages.findAndCountAll({
      where: {
        [Op.or]: [
          { sender_id, receiver_id },
          { receiver_id, sender_id },
        ],
      },
      limit,
      offset,
    });
    return res.status(200).json({
      data: messages.rows,
      pagenation: {
        currentPage: page,
        totalMessages: messages.count,
        totalPages: Math.ceil(messages.count / limit),
      },
    });
  } catch (e) {
    next();
  }
};
