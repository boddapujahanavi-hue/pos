import { Sequelize, DataTypes, Model, Optional } from "sequelize";

interface BrandAttributes {
  brand_id: number;
  brand_name: string;
  status: boolean;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

// Some fields are auto-generated (optional on creation)
interface BrandCreationAttributes extends Optional<BrandAttributes, "brand_id"> {}

export class Brands extends Model<BrandAttributes, BrandCreationAttributes> implements BrandAttributes {
  declare brand_id: number;
  declare brand_name: string;
  declare status: boolean;
  declare created_at?: Date;
  declare updated_at?: Date;
  declare deleted_at?: Date | null;
}

export default (sequelize: Sequelize): typeof Brands => {
  Brands.init(
    {
      brand_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      brand_name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      sequelize,
      timestamps: true,
      tableName: "brands",
      engine: "InnoDB",

      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
      paranoid: true,
    }
  );
  return Brands;
};
