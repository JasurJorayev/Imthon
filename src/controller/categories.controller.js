import { pool } from "../config/db.js";

const searchCategories = async (req, res) => {
  try {
    const categories = await pool.query("SELECT * FROM categories");

    res.status(200).json({
      success: true,
      count: categories.rows.length,
      data: categories.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const addCategories = async (req, res) => {
  try {
    const { name } = req.body;

    const newCategories = await pool.query(
      "INSERT INTO categories(name) VALUES($1) RETURNING *",
      [name]
    );

    res.status(201).json({
      success: true,
      message: "Kategoriya qoshildi",
      data: newCategories.rows[0],
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const updateCategories = async (req, res) => {
  try {
    const id = +req.params.id;
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "ID son bolishi kerak",
      });
    }

    const { name } = req.body;

    const updatedCategories = await pool.query(
      "UPDATE categories SET name = $1 WHERE id = $2 RETURNING *",
      [name, id]
    );

    if (updatedCategories.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Not found category with id: ${id}`,
      });
    }

    return res.status(200).json({
      success: true,
      data: updatedCategories.rows[0],
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export { searchCategories, addCategories, updateCategories };
