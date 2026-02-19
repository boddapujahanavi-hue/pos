"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Orders = void 0;
const sequelize_1 = require("sequelize");
class Orders extends sequelize_1.Model {
}
exports.Orders = Orders;
exports.default = (sequelize) => {
    Orders.init({
        order_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        branch_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        user_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        payment_method: {
            type: sequelize_1.DataTypes.ENUM("UPI", "Cash", "Card"),
            defaultValue: "Cash",
        },
        order_date: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: false,
        },
        total_amount: {
            type: sequelize_1.DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0,
        },
        discount_price: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: true,
        },
        customer_phone: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: true,
        },
        customer_name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: true,
        },
        notes: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: true,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "orders",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        paranoid: true,
    });
    return Orders;
};
