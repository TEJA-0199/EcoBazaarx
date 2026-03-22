const db = require("../config/db");

const logActivity = (data) => {
  return db.query(
    "INSERT INTO user_activity (user_id,product_id,action_type) VALUES (?,?,?)",
    [data.user_id, data.product_id, data.action_type]
  );
};

module.exports = { logActivity };