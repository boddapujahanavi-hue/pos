import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface BranchProductAttributes {
  bp_id: number;
  branch_id: number;
  product_id: number;
  quantity: number;
  remarks: string;
  remarks_quantity: number;
  checked_on: Date;
  confirmed_on: Date;
  status: string;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface BranchProductCreationAttributes extends Optional<BranchProductAttributes, "bp_id"> {}

export class BranchProducts
  extends Model<BranchProductAttributes, BranchProductCreationAttributes>
  implements BranchProductAttributes
{
  declare bp_id: number;
  declare branch_id: number;
  declare product_id: number;
  declare quantity: number;
  declare status: string;
  declare remarks: string;
  declare remarks_quantity: number;
  declare checked_on: Date;
  declare confirmed_on: Date;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof BranchProducts => {
  BranchProducts.init(
    {
      bp_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      branch_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      remarks: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      remarks_quantity: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },

      status: {
        type: DataTypes.ENUM("Pending", "Checked", "Confirmed"),
        defaultValue: "Pending",
      },
      checked_on: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      confirmed_on: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      timestamps: true,
      tableName: "branch_products",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",

      // ✅ enable soft deletes (paranoid mode)
      paranoid: true,
    }
  );
  return BranchProducts;
};
