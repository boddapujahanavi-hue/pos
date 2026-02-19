import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface BranchAttributes {
  branch_id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  status: boolean;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface BranchCreationAttributes extends Optional<BranchAttributes, "branch_id"> {}

export class Branch extends Model<BranchAttributes, BranchCreationAttributes> implements BranchAttributes {
  declare branch_id: number;
  declare name: string;
  declare address: string;
  declare phone: string;
  declare email: string;
  declare status: boolean;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof Branch => {
  Branch.init(
    {
      branch_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      phone: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },

      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },

      address: {
        type: DataTypes.TEXT("long"),
        allowNull: false,
      },

      status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      sequelize,
      timestamps: true,
      tableName: "branchs",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",

      // ✅ enable soft deletes (paranoid mode)
      paranoid: true,
    }
  );
  return Branch;
};
