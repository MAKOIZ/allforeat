import { sequelize } from "./connection"
import { User } from "../models/user"

export default defineEventHandler(async (event) => {
  const params = await readBody(event)

  try {
    await sequelize.authenticate()

    if (params.fn === 'userAuth') {
      const user = await User.findOne({
        where: {
          userName: params.userName,
          userPass: sequelize.fn('md5', params.userPass)
        }
      })

      return {
        status: !!user,
        data: user
      }
    }

  } catch (error) {
    console.error('DB error:', error)
  }

  return { status: false }
})
