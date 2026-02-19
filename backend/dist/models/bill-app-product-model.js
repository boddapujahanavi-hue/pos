"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillAppProducts = void 0;
const sequelize_1 = require("sequelize");
class BillAppProducts extends sequelize_1.Model {
}
exports.BillAppProducts = BillAppProducts;
exports.default = (sequelize) => {
    BillAppProducts.init({
        pr_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        product_name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        status: {
            type: sequelize_1.DataTypes.BOOLEAN,
            defaultValue: true,
        },
        image: {
            type: sequelize_1.DataTypes.TEXT("long"),
            allowNull: true,
        },
        description: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: true,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "bill_app_products",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        paranoid: true,
    });
    return BillAppProducts;
};
