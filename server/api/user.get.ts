import { sequelize } from "./connection"
import { User } from "../models/user"

export default defineEventHandler(async () => {
  try {
    await sequelize.authenticate()
    const users = await User.findAll()
    return users
  } catch (error) {
    console.error('Unable to connect to the DB:', error)
    return []
  }
})
