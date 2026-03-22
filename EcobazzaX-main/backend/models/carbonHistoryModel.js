const db = require("../config/db");

const saveCarbonHistory = (data) => {
  return db.query(
    "INSERT INTO carbon_history (user_id,product_id,carbon_emission,category) VALUES (?,?,?,?)",
    [data.user_id, data.product_id, data.carbon_emission, data.category]
  );
};

module.exports = { saveCarbonHistory };