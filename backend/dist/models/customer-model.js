"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const sequelize_1 = require("sequelize");
class Customer extends sequelize_1.Model {
}
exports.Customer = Customer;
exports.default = (sequelize) => {
    Customer.init({
        customers_id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        customer_name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        customer_phone: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
    }, {
        sequelize,
        timestamps: true,
        tableName: "customers",
        engine: "InnoDB",
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
        paranoid: true,
    });
    return Customer;
};
