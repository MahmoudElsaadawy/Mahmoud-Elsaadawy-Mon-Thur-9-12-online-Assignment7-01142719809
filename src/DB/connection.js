import { Sequelize } from "sequelize"

export const sequelize = new Sequelize("assignment7", "root", "", {
  host: "localhost",
  dialect: "mysql",
})

export const testConnection = async()=> {
  try {
    await sequelize.authenticate()
    console.log("connected to DB successfully")
  } catch(e) {
    console.log(`connection to DB failed ${e}`)
}}