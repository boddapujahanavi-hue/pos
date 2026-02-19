import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface ProductAttributes {
  pr_id: number;
  category_id: number;
  brand_id: number;
  branch_id: number;
  product_name: string;
  image: string;
  description: string;
  mrp_price: number;
  discount_price: number;
  barcode: string;
  quantity: number;
  qty_alert: number;
  manufacturing_date: Date;
  expiry_date: Date;
  status: string;
  gst: number;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface ProductCreationAttributes extends Optional<ProductAttributes, "pr_id"> {}

export class Products extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
  declare pr_id: number;
  declare branch_id: number;
  declare category_id: number;
  declare brand_id: number;
  declare product_name: string;
  declare image: string;
  declare description: string;
  declare mrp_price: number;
  declare discount_price: number;
  declare barcode: string;
  declare qty_alert: number;
  declare quantity: number;
  declare manufacturing_date: Date;
  declare expiry_date: Date;
  declare status: string;
  declare gst: number;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof Products => {
  Products.init(
    {
      pr_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      branch_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      brand_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      product_name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      image: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },
      description: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      barcode: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true,
      },
      mrp_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },

      discount_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },

      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      qty_alert: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      status: {
        type: DataTypes.ENUM("available", "un-available", "discontinued"),
        allowNull: false,
        defaultValue: "available",
      },
      gst: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      manufacturing_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      expiry_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      timestamps: true,

      tableName: "products",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
      paranoid: true,
    }
  );
  return Products;
};
