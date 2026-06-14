const { pool } = require('../database');

async function createUser({ name, email, password }) {
  const [result] = await pool.execute(
    'INSERT INTO Users (name, email, password) VALUES (?, ?, ?)',
    [name, email, password]
  );
  return { id: result.insertId, name, email };
}

async function findUserByEmail(email) {
  const [rows] = await pool.execute('SELECT * FROM Users WHERE email = ?', [email]);
  return rows[0];
}

async function findUserById(id) {
  const [rows] = await pool.execute('SELECT id, name, email FROM Users WHERE id = ?', [id]);
  return rows[0];
}

module.exports = { createUser, findUserByEmail, findUserById };
