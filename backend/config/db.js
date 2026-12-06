import mysql from "mysql2/promise";

const db = await mysql.createConnection({
  host: "localhost",
  port: 3307,
  user: "root",
  password: "",
  database: "hospital_db",
});

console.log("MySQL Connected ✅");

export default db;