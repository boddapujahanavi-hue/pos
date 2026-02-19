import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface BillAppUsersAttributes {
  user_id: number;
  name: string;
  password: string;
  phone: string;
  status: boolean;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface UserCreationAttributes extends Optional<BillAppUsersAttributes, "user_id"> {}

export class BillAppUsers
  extends Model<BillAppUsersAttributes, UserCreationAttributes>
  implements BillAppUsersAttributes
{
  declare user_id: number;
  declare password: string;
  declare phone: string;
  declare name: string;
  declare status: boolean;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof BillAppUsers => {
  BillAppUsers.init(
    {
      user_id: {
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
      password: {
        type: DataTypes.STRING,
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
      tableName: "bill_app_users",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
      paranoid: true,
    }
  );
  return BillAppUsers;
};
