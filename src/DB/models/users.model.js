import { sequelize } from "../connection.js"
import { DataTypes } from "sequelize"

const checkNameLength = (name)=> {
  if(name.length <= 2){
    throw new Error ("name must be greater than 2")
  }
}

export const userModel = sequelize.define(
  "Users",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(),
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING(),
      validate: {
        checkPasswordLength(password){
          if (password.length <= 6){
            throw new Error("password must be greater than 6")
          }
        }
      }
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      validate: {
        isIn: {
          args: [["user", "admin"]],
          msg: "wrong user role"
        }
      }
    },
  },
  {
    hooks: {
      beforeCreate: (user)=> {
        checkNameLength(user.name)
      },
    },
    indexes: [
      {
        unique: true,
        fields: ["email"],
      },
    ],
    timestamps: true,
  },
)