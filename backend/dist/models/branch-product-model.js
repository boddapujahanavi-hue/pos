"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BranchProducts = void 0;
const sequelize_1 = require("sequelize");
class BranchProducts extends sequelize_1.Model {
}
exports.BranchProducts = BranchProducts;
exports.default = (sequelize) => {
    BranchProducts.init({
        bp_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        branch_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        product_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        quantity: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        remarks: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: true,
        },
        remarks_quantity: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: true,
        },
        status: {
            type: sequelize_1.DataTypes.ENUM("Pending", "Checked", "Confirmed"),
            defaultValue: "Pending",
        },
        checked_on: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: true,
        },
        confirmed_on: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: true,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "branch_products",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        // ✅ enable soft deletes (paranoid mode)
        paranoid: true,
    });
    return BranchProducts;
};
