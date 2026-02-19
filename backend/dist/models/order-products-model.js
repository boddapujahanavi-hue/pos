"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderProducts = void 0;
const sequelize_1 = require("sequelize");
class OrderProducts extends sequelize_1.Model {
}
exports.OrderProducts = OrderProducts;
exports.default = (sequelize) => {
    OrderProducts.init({
        op_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        order_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        pr_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        quantity: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        price: {
            type: sequelize_1.DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0,
        },
        is_combo: {
            type: sequelize_1.DataTypes.BOOLEAN,
            allowNull: false,
        },
    }, {
        sequelize,
        timestamps: false,
        tableName: "order_products",
        engine: "InnoDB",
    });
    return OrderProducts;
};
