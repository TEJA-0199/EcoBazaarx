const db = require("../config/db");

const createUser = (user) => {
  const query = "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)";
  return db.query(query, [user.name, user.email, user.password, user.role]);
};

const getUserById = async (id) => {
  const [rows] = await db.query(
    `SELECT id, name, email, role,
            carbon_budget,
            sustainability_streak,
            total_co2_saved,
            total_plastic_saved,
            eco_points,
            created_at
     FROM users
     WHERE id = ?
     LIMIT 1`,
    [id]
  )

  return rows[0]
}

const updateUser = (id, user) => {
  return db.query(
    "UPDATE users SET name=?, email=?, role=? WHERE id=?",
    [user.name, user.email, user.role, id]
  );
};

const deleteUser = (id) => {
  return db.query("DELETE FROM users WHERE id=?", [id]);
};

module.exports = {
  createUser,
  getUserById,
  updateUser,
  deleteUser
};