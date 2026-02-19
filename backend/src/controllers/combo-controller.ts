import { Request, Response, NextFunction } from "express";
import connectDB from "../misc/db";
import { AppError } from "../apperror";

export const crateCombo = async (req: Request, res: Response, next: NextFunction) => {
  const { Combo, ComboProduct, sequelize } = await connectDB();
  const transaction = await sequelize.transaction();
  const { services, ...comboData } = req.body;
  console.log(req.body);
  try {
    const checkCombo = await Combo.findOne({ where: { combo_name: comboData.combo_name } });
    if (checkCombo) throw new AppError("Combo already existed", 400);

    if (!Array.isArray(services) || services.length === 0) throw new AppError("Combo must contain services array", 400);

    const newCombo = await Combo.create(comboData, { transaction });
    for (const service of services) {
      const payLoad = { combo_id: newCombo.combo_id, ...service };
      await ComboProduct.create(payLoad, { transaction });
    }

    await transaction.commit();

    return res.status(201).json({ success: true, message: "Combo created successfully", data: { order: newCombo } });
  } catch (e) {
    console.error(e);
    if (transaction) await transaction.rollback();
    next(e);
  }
};

export const fetchCombos = async (req: Request, res: Response, next: NextFunction) => {
  const { Combo, ComboProduct, Products } = await connectDB();
  const limit = parseInt((req.query.limit as string) || "10", 10);
  const page = parseInt((req.query.page as string) || "1", 10);
  const branch_id = req.params;
  try {
    const offset = (page - 1) * limit;

    const products = await Combo.findAndCountAll({
      where: branch_id,
      include: { model: ComboProduct, include: [{ model: Products }] },
      offset: page === 0 ? undefined : offset,
      limit: page === 0 ? undefined : limit,
      order: [["created_at", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: products.rows,
      currenPage: page,
      totalUsers: products.count,
      totalPages: Math.ceil(products.count / limit),
    });
  } catch (e) {
    console.error(e);
    next(e);
  }
};
