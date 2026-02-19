"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillAppUsers = void 0;
const sequelize_1 = require("sequelize");
class BillAppUsers extends sequelize_1.Model {
}
exports.BillAppUsers = BillAppUsers;
exports.default = (sequelize) => {
    BillAppUsers.init({
        user_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        password: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        status: {
            type: sequelize_1.DataTypes.BOOLEAN,
            defaultValue: true,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "bill_app_users",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        paranoid: true,
    });
    return BillAppUsers;
};
