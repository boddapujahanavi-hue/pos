"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Products = void 0;
const sequelize_1 = require("sequelize");
class Products extends sequelize_1.Model {
}
exports.Products = Products;
exports.default = (sequelize) => {
    Products.init({
        pr_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        branch_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        category_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        brand_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        product_name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        image: {
            type: sequelize_1.DataTypes.TEXT("long"),
            allowNull: true,
        },
        description: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: true,
        },
        barcode: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: true,
            unique: true,
        },
        mrp_price: {
            type: sequelize_1.DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0,
        },
        discount_price: {
            type: sequelize_1.DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0,
        },
        quantity: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        qty_alert: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        status: {
            type: sequelize_1.DataTypes.ENUM("available", "un-available", "discontinued"),
            allowNull: false,
            defaultValue: "available",
        },
        gst: {
            type: sequelize_1.DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0,
        },
        manufacturing_date: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: true,
        },
        expiry_date: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: true,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "products",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        paranoid: true,
    });
    return Products;
};
