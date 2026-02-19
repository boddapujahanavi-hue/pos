"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Combo = void 0;
const sequelize_1 = require("sequelize");
class Combo extends sequelize_1.Model {
}
exports.Combo = Combo;
exports.default = (sequelize) => {
    Combo.init({
        combo_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        branch_id: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: true,
        },
        combo_name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        description: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        combo_price: {
            type: sequelize_1.DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0,
        },
        combo_quantity: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: true,
        },
        combo_gst: {
            type: sequelize_1.DataTypes.DECIMAL(10, 2),
            allowNull: true,
            defaultValue: 0,
        },
        status: {
            type: sequelize_1.DataTypes.BOOLEAN,
            defaultValue: true,
        },
        is_product: {
            type: sequelize_1.DataTypes.BOOLEAN,
            defaultValue: false,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "combo",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        // ✅ enable soft deletes (paranoid mode)
        paranoid: true,
    });
    return Combo;
};
