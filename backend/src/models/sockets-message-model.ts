import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface MessageAttributes {
  message_id: number;
  sender_id: number;
  receiver_id: number;
  message: string;
  is_read: boolean;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface MessageCreationAttributes extends Optional<MessageAttributes, "message_id"> {}

export class Users extends Model<MessageAttributes, MessageCreationAttributes> implements MessageAttributes {
  declare message_id: number;
  declare sender_id: number;
  declare receiver_id: number;
  declare message: string;
  declare is_read: boolean;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof Users => {
  Users.init(
    {
      message_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      sender_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      receiver_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      message: {
        type: DataTypes.TEXT("long"),
        allowNull: false,
      },

      is_read: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      timestamps: true,
      tableName: "socket_messages",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
      paranoid: true,
    }
  );
  return Users;
};
