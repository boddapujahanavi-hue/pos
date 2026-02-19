"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Branch = void 0;
const sequelize_1 = require("sequelize");
class Branch extends sequelize_1.Model {
}
exports.Branch = Branch;
exports.default = (sequelize) => {
    Branch.init({
        branch_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        email: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        address: {
            type: sequelize_1.DataTypes.TEXT("long"),
            allowNull: false,
        },
        status: {
            type: sequelize_1.DataTypes.BOOLEAN,
            defaultValue: true,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "branchs",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        // ✅ enable soft deletes (paranoid mode)
        paranoid: true,
    });
    return Branch;
};
