import { pool } from "../config/db.js"

const search = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM books")

        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}

const add = async (req, res) => {
    try {
        const { title, author, price, category_id } = req.body

        const newBook = await pool.query(
            "INSERT INTO books(title, author, price, category_id) VALUES($1, $2, $3, $4) RETURNING *",
            [title, author, price, category_id]
        )

        res.status(201).json({
            success: true,
            message: "Kitob qoshildi",
            data: newBook.rows[0]
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const update = async (req, res) => {
    try {
        const id = +req.params.id
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "ID son bolishi kerak"
            })
        }

        const { title, author, price, category_id } = req.body

        const updatedBook = await pool.query(
            "UPDATE books SET title = $1, author = $2, price = $3, category_id = $4 WHERE id = $5 RETURNING *",
            [title, author, price, category_id, id]
        )

        if (updatedBook.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: `Not found book with id: ${id}`
            })
        }

        return res.status(200).json({
            success: true,
            data: updatedBook.rows[0]
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

export { search, add, update }
