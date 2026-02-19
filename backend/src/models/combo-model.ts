import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface ComboAttributes {
  combo_id: number;
  branch_id: number;
  combo_name: string;
  description: string;
  combo_price: number;
  combo_quantity: number;
  combo_gst: number;
  status: boolean;
  is_product: boolean;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface ComboCreationAttributes extends Optional<ComboAttributes, "combo_id"> {}

export class Combo extends Model<ComboAttributes, ComboCreationAttributes> implements ComboAttributes {
  declare combo_id: number;
  declare branch_id: number;
  declare combo_name: string;
  declare description: string;
  declare combo_price: number;
  declare combo_quantity: number;
  declare combo_gst: number;
  declare status: boolean;
  declare is_product: boolean;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof Combo => {
  Combo.init(
    {
      combo_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      branch_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },

      combo_name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },

      description: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      combo_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      combo_quantity: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      combo_gst: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      is_product: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      timestamps: true,
      tableName: "combo",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",

      // ✅ enable soft deletes (paranoid mode)
      paranoid: true,
    }
  );
  return Combo;
};
