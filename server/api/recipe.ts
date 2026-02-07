import mysql from 'mysql2/promise'
import type { RowDataPacket, ResultSetHeader } from 'mysql2'

export default defineEventHandler(async (event) => {

  let db

  try {

    // ================= CONNECT DATABASE =================
    db = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'allforeat'
    })

    const body = await readBody(event)

    // ================= INSERT =================
    if (body.fn === 'insert') {

      const { menuID, menuN, menuR, menuC } = body.recipe

      await db.execute<ResultSetHeader>(
        `INSERT INTO recipess 
         (menuID, menuN, menuR, menuC, dayadd)
         VALUES (?, ?, ?, ?, CURDATE())`,
        [menuID, menuN, menuR, menuC]
      )

      return { status: true }
    }

    // ================= SELECT ALL =================
    if (body.fn === 'select') {

      const [rows] = await db.execute<RowDataPacket[]>(
        `SELECT * FROM recipess ORDER BY menuID DESC`
      )

      return { status: true, data: rows }
    }

    // ================= SELECT ONE =================
    if (body.fn === 'selectOne') {

      const [rows] = await db.execute<RowDataPacket[]>(
        `SELECT * FROM recipess WHERE menuID = ?`,
        [body.id]
      )

      return { status: true, data: rows[0] || null }
    }

    // ================= UPDATE =================
    if (body.fn === 'update') {

      const { menuID, menuN, menuR, menuC } = body.recipe

      await db.execute<ResultSetHeader>(
        `UPDATE recipess 
         SET menuN = ?, menuR = ?, menuC = ?
         WHERE menuID = ?`,
        [menuN, menuR, menuC, menuID]
      )

      return { status: true }
    }

    // ================= DELETE =================
    if (body.fn === 'delete') {

      await db.execute<ResultSetHeader>(
        `DELETE FROM recipess WHERE menuID = ?`,
        [body.id]
      )

      return { status: true }
    }

    return { status: false, message: 'Invalid function' }

  } catch (err) {
    console.error('Database Error:', err)
    return { status: false, message: 'Database error' }
  } finally {
    if (db) await db.end()   // 🔥 ปิด connection ทุกครั้ง
  }

})
