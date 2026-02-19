"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillAppOrders = void 0;
const sequelize_1 = require("sequelize");
class BillAppOrders extends sequelize_1.Model {
}
exports.BillAppOrders = BillAppOrders;
exports.default = (sequelize) => {
    BillAppOrders.init({
        order_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        gst: {
            type: sequelize_1.DataTypes.DECIMAL(10, 2),
            allowNull: true,
            defaultValue: 0.0,
        },
        user_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        order_date: {
            type: sequelize_1.DataTypes.DATE,
        },
        total_amount: {
            type: sequelize_1.DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0,
        },
        payment_method: {
            type: sequelize_1.DataTypes.ENUM("cash", "online"),
            defaultValue: "cash",
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "bill_app_orders",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        paranoid: true,
    });
    return BillAppOrders;
};
