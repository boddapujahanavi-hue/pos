"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillAppOrderProducts = void 0;
const sequelize_1 = require("sequelize");
class BillAppOrderProducts extends sequelize_1.Model {
}
exports.BillAppOrderProducts = BillAppOrderProducts;
exports.default = (sequelize) => {
    BillAppOrderProducts.init({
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
    }, {
        sequelize,
        timestamps: false,
        tableName: "bill_app_order_products",
        engine: "InnoDB",
    });
    return BillAppOrderProducts;
};
