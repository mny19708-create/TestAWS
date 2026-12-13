const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'appdb',
  user: process.env.DB_USER || 'appuser',
  password: process.env.DB_PASSWORD || 'secretpassword',
});

// READ all students
app.get('/api/students', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE student
app.post('/api/students', async (req, res) => {
  const { student_code, full_name, major, email } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO students (student_code, full_name, major, email)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [student_code, full_name, major, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// UPDATE student
app.put('/api/students/:id', async (req, res) => {
  const { id } = req.params;
  const { student_code, full_name, major, email } = req.body;
  try {
    const result = await pool.query(
      `UPDATE students
       SET student_code = $1, full_name = $2, major = $3, email = $4
       WHERE id = $5 RETURNING *`,
      [student_code, full_name, major, email, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE student
app.delete('/api/students/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM students WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ deleted: true, id: Number(id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Student CRUD API running on port 3000'));