import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface BillAppOrderProductsAttributes {
  op_id: number;
  order_id: number;
  pr_id: number;
  quantity: number;
  price: number;
}

// Some fields are auto-generated (optional on creation)
interface OrderProductsCreationAttributes extends Optional<BillAppOrderProductsAttributes, "op_id"> {}

export class BillAppOrderProducts
  extends Model<BillAppOrderProductsAttributes, OrderProductsCreationAttributes>
  implements BillAppOrderProductsAttributes
{
  declare op_id: number;
  declare order_id: number;
  declare pr_id: number;
  declare quantity: number;
  declare price: number;
}

export default (sequelize: Sequelize): typeof BillAppOrderProducts => {
  BillAppOrderProducts.init(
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
    },
    {
      sequelize,
      timestamps: false,
      tableName: "bill_app_order_products",
      engine: "InnoDB",
    }
  );
  return BillAppOrderProducts;
};
