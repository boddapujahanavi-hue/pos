"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DummyBranchProducts = void 0;
const sequelize_1 = require("sequelize");
class DummyBranchProducts extends sequelize_1.Model {
}
exports.DummyBranchProducts = DummyBranchProducts;
exports.default = (sequelize) => {
    DummyBranchProducts.init({
        dbp_id: {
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
        is_confirmed: {
            type: sequelize_1.DataTypes.BOOLEAN,
            defaultValue: false,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "dummy_branch_products",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        // ✅ enable soft deletes (paranoid mode)
        paranoid: true,
    });
    return DummyBranchProducts;
};
