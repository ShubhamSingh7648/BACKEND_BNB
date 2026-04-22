import {
  Model,
  DataTypes,
  Sequelize,
  CreationOptional,
  InferAttributes,
  InferCreationAttributes
} from "sequelize";

class Hotel extends Model<
  InferAttributes<Hotel>,
  InferCreationAttributes<Hotel>
> {
  declare id: CreationOptional<number>;
  declare name: string;
  declare address: string;
  declare location: string;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare rating: CreationOptional<number>;
  declare ratingCount: CreationOptional<number>;
}

export function initHotelModel(sequelize: Sequelize) {
  Hotel.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false
      },

      address: {
        type: DataTypes.STRING,
        allowNull: false
      },

      location: {
        type: DataTypes.STRING,
        allowNull: false
      },

      rating: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0
      },

      ratingCount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
      },

      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE
    },
    {
      sequelize,
      tableName: "hotels",
      underscored: true,
      timestamps: true
    }
  );

  return Hotel;
}

export default Hotel;
