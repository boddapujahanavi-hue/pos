"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComboProduct = void 0;
const sequelize_1 = require("sequelize");
class ComboProduct extends sequelize_1.Model {
}
exports.ComboProduct = ComboProduct;
exports.default = (sequelize) => {
    ComboProduct.init({
        cp_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        combo_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        pr_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        // barcode: {
        //   type: DataTypes.STRING,
        //   allowNull: false,
        // },
        price: {
            type: sequelize_1.DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "combo_product",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        // ✅ enable soft deletes (paranoid mode)
        paranoid: true,
    });
    return ComboProduct;
};
