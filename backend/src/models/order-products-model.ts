import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface OrderProductsAttributes {
  op_id: number;
  order_id: number;
  pr_id: number;
  quantity: number;
  price: number;
  is_combo: boolean;
}

// Some fields are auto-generated (optional on creation)
interface OrderProductsCreationAttributes extends Optional<OrderProductsAttributes, "op_id"> {}

export class OrderProducts
  extends Model<OrderProductsAttributes, OrderProductsCreationAttributes>
  implements OrderProductsAttributes
{
  declare op_id: number;
  declare order_id: number;
  declare pr_id: number;
  declare quantity: number;
  declare price: number;
  declare is_combo: boolean;
}

export default (sequelize: Sequelize): typeof OrderProducts => {
  OrderProducts.init(
    {
      op_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      order_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      pr_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      is_combo: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
    },
    {
      sequelize,
      timestamps: false,
      tableName: "order_products",
      engine: "InnoDB",
    }
  );
  return OrderProducts;
};
