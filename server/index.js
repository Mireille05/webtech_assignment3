import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool, { initDB } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Initialize Database
initDB();

// --- USERS ROUTES ---

// Register User
app.post('/users/register', async (req, res) => {
  const { fullname, email, password } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO users (fullname, email, password) VALUES ($1, $2, $3) RETURNING *',
      [fullname, email, password]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Registration failed. Email might already exist." });
  }
});

// Login User (Mocking based on frontend query param style)
app.post('/users/login', async (req, res) => {
  const { email, password } = req.query;
  try {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1 AND password = $2',
      [email, password]
    );
    if (result.rows.length > 0) {
      res.json(result.rows[0]);
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
});

// Get All Users
app.get('/users/all', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, fullname, email FROM users ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

// Update User
app.put('/users/update/:id', async (req, res) => {
  const { id } = req.params;
  const { fullname, email, password } = req.body;
  try {
    const result = await pool.query(
      'UPDATE users SET fullname = $1, email = $2, password = $3 WHERE id = $4 RETURNING *',
      [fullname, email, password, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  }
});

// Delete User
app.delete('/users/delete/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM users WHERE id = $1', [id]);
    res.json({ message: "User deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
});

// --- LOCATIONS ROUTES ---

// Get All Locations
app.get('/locations/all', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, code, type, parent_code as "parentCode" FROM locations ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch locations" });
  }
});

// Add Location
app.post('/locations/add', async (req, res) => {
  const { name, code, type, parentCode } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO locations (name, code, type, parent_code) VALUES ($1, $2, $3, $4) RETURNING id, name, code, type, parent_code as "parentCode"',
      [name, code, type, parentCode]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add location. Code might already exist." });
  }
});

// Update Location
app.put('/locations/update/:id', async (req, res) => {
  const { id } = req.params;
  const { name, code, type, parentCode } = req.body;
  try {
    const result = await pool.query(
      'UPDATE locations SET name = $1, code = $2, type = $3, parent_code = $4 WHERE id = $5 RETURNING id, name, code, type, parent_code as "parentCode"',
      [name, code, type, parentCode, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  }
});

// Delete Location
app.delete('/locations/delete/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM locations WHERE id = $1', [id]);
    res.json({ message: "Location deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
