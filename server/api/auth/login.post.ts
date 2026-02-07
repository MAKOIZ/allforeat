import { defineEventHandler, readBody } from 'h3'
import { User } from '~/server/models/user'

export default defineEventHandler(async (event) => {
    try {
        const body = await readBody(event)
        const { username, password } = body

        if (!username || !password) {
            return {
                success: false,
                message: 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน'
            }
        }



        // Find user by username
        const user = await User.findOne({
            where: {
                userName: username
            }
        })

        if (!user) {
            console.log('User not found in DB')
            return {
                success: false,
                message: 'ไม่พบผู้ใช้นี้ในระบบ'
            }
        }

        // Check password (MD5 hash)
        const crypto = await import('crypto')
        const hashedPassword = crypto.createHash('md5').update(password).digest('hex')

        if (user.userPass !== hashedPassword) {
            return {
                success: false,
                message: 'รหัสผ่านไม่ถูกต้อง'
            }
        }

        // Return success with user info (excluding password)
        return {
            success: true,
            user: {
                id: user.userID,
                username: user.userName,
                fullname: user.userFullname,
                role: user.userStatus // Using status as role
            }
        }

    } catch (error) {
        console.error('Login error:', error)
        return {
            success: false,
            message: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ'
        }
    }
})
