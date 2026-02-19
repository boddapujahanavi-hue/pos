"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = setupAssociations;
function setupAssociations(models) {
    const { Users, Branch, Brands, Category, Products, Orders, OrderProducts, Combo, ComboProduct, 
    ////////////
    BillAppUsers, BillAppOrders, BillAppOrderProducts, BillAppProducts, } = models;
    Users.belongsTo(Branch, {
        foreignKey: "branch_id",
        sourceKey: "branch_id",
        onDelete: "CASCADE",
    });
    Products.hasMany(Brands, {
        foreignKey: "brand_id",
        sourceKey: "brand_id",
        onDelete: "CASCADE",
    });
    Products.hasMany(Category, {
        foreignKey: "category_id",
        sourceKey: "category_id",
        onDelete: "CASCADE",
    });
    Orders.hasMany(OrderProducts, {
        foreignKey: "order_id",
        sourceKey: "order_id",
        onDelete: "CASCADE",
    });
    OrderProducts.hasMany(Products, {
        foreignKey: "pr_id",
        sourceKey: "pr_id",
        onDelete: "CASCADE",
    });
    Combo.hasMany(ComboProduct, {
        foreignKey: "combo_id",
        sourceKey: "combo_id",
        onDelete: "CASCADE",
    });
    ComboProduct.belongsTo(Combo, {
        foreignKey: "combo_id",
        sourceKey: "combo_id",
        onDelete: "CASCADE",
    });
    ComboProduct.belongsTo(Products, {
        foreignKey: "pr_id",
        sourceKey: "pr_id",
        onDelete: "CASCADE",
    });
    OrderProducts.belongsTo(ComboProduct, {
        foreignKey: "pr_id",
        targetKey: "pr_id",
    });
    // bill app associations
    BillAppOrders.belongsTo(BillAppUsers, {
        foreignKey: "user_id",
        sourceKey: "user_id",
        onDelete: "CASCADE",
    });
    BillAppOrderProducts.belongsTo(BillAppOrders, {
        foreignKey: "order_id",
        sourceKey: "order_id",
        onDelete: "CASCADE",
    });
    BillAppOrders.hasMany(BillAppOrderProducts, {
        foreignKey: "order_id",
        sourceKey: "order_id",
        onDelete: "CASCADE",
    });
    BillAppOrderProducts.belongsTo(BillAppProducts, {
        foreignKey: "pr_id",
        sourceKey: "pr_id",
        onDelete: "CASCADE",
    });
}
