const db = require("../config/db");

// Create a new user
const createUser = (user, callback) => {
  const sql = `
    INSERT INTO users
    (full_name, email, password, role, department, graduation_year)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      user.full_name,
      user.email,
      user.password,
      user.role,
      user.department,
      user.graduation_year
    ],
    callback
  );
};

// Find user by email
const findUserByEmail = (email, callback) => {
  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    callback
  );
};

// Find user by ID
const findUserById = (id, callback) => {
  db.query(
    "SELECT * FROM users WHERE id = ?",
    [id],
    callback
  );
};

// Get user profile
const getUserProfile = (id, callback) => {
  db.query(
    "SELECT id, full_name, email, role, department, graduation_year FROM users WHERE id = ?",
    [id],
    callback
  );
};

// Update user profile
const updateUserProfile = (id, user, callback) => {
  db.query(
    `UPDATE users
     SET full_name = ?, department = ?, graduation_year = ?
     WHERE id = ?`,
    [
      user.full_name,
      user.department,
      user.graduation_year,
      id
    ],
    callback
  );
};

// Update password
const updatePassword = (id, password, callback) => {
  db.query(
    "UPDATE users SET password = ? WHERE id = ?",
    [password, id],
    callback
  );
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  getUserProfile,
  updateUserProfile,
  updatePassword
};