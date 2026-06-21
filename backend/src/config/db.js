const sql = require("mssql");
require("dotenv").config();
const config = {
  server: "127.0.0.1",
  port: 1433,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};
const connectDB = async () => {
  try {
    await sql.connect(config);
    console.log("✅ Connected to SQL Server");
  } catch (err) {
    console.log("❌ DB Error:", err);
  }
};

module.exports = { sql, connectDB };