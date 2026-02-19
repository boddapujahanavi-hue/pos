import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface BillAppProductAttributes {
  pr_id: number;
  product_name: string;
  image: string;
  description: string;
  status: boolean;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface ProductCreationAttributes extends Optional<BillAppProductAttributes, "pr_id"> {}

export class BillAppProducts
  extends Model<BillAppProductAttributes, ProductCreationAttributes>
  implements BillAppProductAttributes
{
  declare pr_id: number;
  declare product_name: string;
  declare image: string;
  declare description: string;
  declare status: boolean;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof BillAppProducts => {
  BillAppProducts.init(
    {
      pr_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      product_name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      image: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },
      description: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      sequelize,
      timestamps: true,

      tableName: "bill_app_products",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
      paranoid: true,
    }
  );
  return BillAppProducts;
};
