import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface OrderAttributes {
  order_id: number;
  user_id: number;
  branch_id: number;
  order_date: Date;
  total_amount: number;
  discount_price: string;
  payment_method: string;
  notes: string;
  customer_phone: string;
  customer_name: string;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface OrderCreationAttributes extends Optional<OrderAttributes, "order_id"> {}

export class Orders extends Model<OrderAttributes, OrderCreationAttributes> implements OrderAttributes {
  declare order_id: number;
  declare user_id: number;
  declare branch_id: number;
  declare order_date: Date;
  declare total_amount: number;
  declare discount_price: string;
  declare payment_method: string;
  declare customer_phone: string;
  declare customer_name: string;
  declare notes: string;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof Orders => {
  Orders.init(
    {
      order_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      branch_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      payment_method: {
        type: DataTypes.ENUM("UPI", "Cash", "Card"),
        defaultValue: "Cash",
      },
      order_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      total_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      discount_price: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      customer_phone: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      customer_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      notes: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      sequelize,
      timestamps: true,
      tableName: "orders",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",

      paranoid: true,
    }
  );
  return Orders;
};
