import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface ComboProductAttributes {
  cp_id: number;
  combo_id: number;
  pr_id: number;
  // barcode: string;
  price: number;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface ComboProductCreationAttributes extends Optional<ComboProductAttributes, "cp_id"> {}

export class ComboProduct
  extends Model<ComboProductAttributes, ComboProductCreationAttributes>
  implements ComboProductAttributes
{
  declare cp_id: number;
  declare combo_id: number;
  declare pr_id: number;
  // declare barcode: string;
  declare price: number;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof ComboProduct => {
  ComboProduct.init(
    {
      cp_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      combo_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      pr_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      // barcode: {
      //   type: DataTypes.STRING,
      //   allowNull: false,
      // },

      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      timestamps: true,
      tableName: "combo_product",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",

      // ✅ enable soft deletes (paranoid mode)
      paranoid: true,
    }
  );
  return ComboProduct;
};
