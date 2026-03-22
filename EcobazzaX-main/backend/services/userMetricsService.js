const db = require("../config/db");

const getUserMetrics = async (userId) => {
  const [rows] = await db.query(
    "SELECT SUM(carbon_emission) as totalCarbon FROM carbon_history WHERE user_id=?",
    [userId]
  );

  return rows[0];
};

module.exports = { getUserMetrics };