"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Users = void 0;
const sequelize_1 = require("sequelize");
class Users extends sequelize_1.Model {
}
exports.Users = Users;
exports.default = (sequelize) => {
    Users.init({
        message_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        sender_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        receiver_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        message: {
            type: sequelize_1.DataTypes.TEXT("long"),
            allowNull: false,
        },
        is_read: {
            type: sequelize_1.DataTypes.BOOLEAN,
            defaultValue: false,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "socket_messages",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        paranoid: true,
    });
    return Users;
};
