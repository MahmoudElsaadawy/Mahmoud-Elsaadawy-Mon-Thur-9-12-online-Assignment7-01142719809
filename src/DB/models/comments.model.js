import { sequelize } from "../connection.js"
import { DataTypes, Model } from "sequelize"

export class commentModel extends Model{}

commentModel.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  content: {
    type: DataTypes.TEXT,
  },
  postId: {
    type: DataTypes.INTEGER,
  },
  userId: {
    type: DataTypes.INTEGER,
  },
  },
  {
    sequelize,
    timestamps: true,
    modelName: 'Comments',
  }
)