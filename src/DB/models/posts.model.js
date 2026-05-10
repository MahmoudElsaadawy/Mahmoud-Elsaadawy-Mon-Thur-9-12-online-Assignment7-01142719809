import { sequelize } from "../connection.js"
import { DataTypes, Model } from "sequelize"

export class postModel extends Model{}

postModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING(),
    },
    content: {
      type: DataTypes.TEXT(),
    },
    userId: {
      type: DataTypes.INTEGER(),
    }
  },
  {
    sequelize,
    timestamps: true,
    modelName: 'Posts',
    paranoid: true,
  },
)