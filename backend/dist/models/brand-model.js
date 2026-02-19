"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Brands = void 0;
const sequelize_1 = require("sequelize");
class Brands extends sequelize_1.Model {
}
exports.Brands = Brands;
exports.default = (sequelize) => {
    Brands.init({
        brand_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        brand_name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        status: {
            type: sequelize_1.DataTypes.BOOLEAN,
            defaultValue: true,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "brands",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        paranoid: true,
    });
    return Brands;
};
