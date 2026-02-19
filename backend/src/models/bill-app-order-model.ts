import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface BillAppOrderAttributes {
  order_id: number;
  user_id: number;
  gst: number;
  order_date: Date;
  total_amount: number;
  payment_method: string;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface OrderCreationAttributes extends Optional<BillAppOrderAttributes, "order_id"> {}

export class BillAppOrders
  extends Model<BillAppOrderAttributes, OrderCreationAttributes>
  implements BillAppOrderAttributes
{
  declare order_id: number;
  declare user_id: number;
  declare order_date: Date;
  declare total_amount: number;
  declare payment_method: string;
  declare gst: number;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof BillAppOrders => {
  BillAppOrders.init(
    {
      order_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      gst: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        defaultValue: 0.0,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      order_date: {
        type: DataTypes.DATE,
      },
      total_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      payment_method: {
        type: DataTypes.ENUM("cash", "online"),
        defaultValue: "cash",
      },
    },
    {
      sequelize,
      timestamps: true,
      tableName: "bill_app_orders",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
      paranoid: true,
    }
  );
  return BillAppOrders;
};
