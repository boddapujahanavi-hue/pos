import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface UserAttributes {
  user_id: number;
  branch_id: number;
  name: string;
  password: string;
  email: string;
  role: string;
  status: boolean;
  last_login: Date;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface UserCreationAttributes extends Optional<UserAttributes, "user_id"> {}

export class Users extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  declare user_id: number;
  declare branch_id: number;
  declare email: string;
  declare password: string;
  declare role: string;
  declare name: string;
  declare status: boolean;
  declare last_login: Date;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof Users => {
  Users.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      branch_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM("admin", "branch", "cashier", "super_admin"),
        defaultValue: "cashier",
      },
      last_login: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      sequelize,
      timestamps: true,
      tableName: "users",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
      paranoid: true,
    }
  );
  return Users;
};
