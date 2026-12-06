const db = require("../config/db");

exports.findDoctorByEmail = (email, callback) => {
  const sql = "SELECT * FROM doctor_register WHERE email = ?";
  db.query(sql, [email], callback);
};