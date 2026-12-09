// Konfigurasi database dibaca dari environment variable (.env lokal atau dashboard Render).
// Tanpa .env, nilainya sama dengan config.json lama: MySQL lokal root@127.0.0.1/hazza_bike.
require("dotenv").config();

const base = {
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || null,
  database: process.env.DB_NAME || "hazza_bike",
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  dialect: "mysql",
  logging: process.env.NODE_ENV === "production" ? false : console.log,
};

// Database cloud seperti TiDB Cloud mewajibkan koneksi terenkripsi (SSL/TLS).
if (process.env.DB_SSL === "true") {
  base.dialectOptions = {
    ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true },
  };
}

module.exports = {
  development: base,
  test: { ...base, database: process.env.DB_NAME || "database_test" },
  production: base,
};
