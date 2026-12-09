const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

// Impor instance sequelize dari models
const { sequelize } = require("./models");

// Siapkan database: cek koneksi, buat tabel bila belum ada, buat akun admin awal.
async function initDatabase() {
  await sequelize.authenticate();
  console.log("MySQL connected!");

  await sequelize.sync({ force: false });
  console.log("Tabel sudah disinkronkan!");

  const { Admin } = require("./models");
  const [, created] = await Admin.findOrCreate({
    where: { username: "admin" },
    defaults: {
      name: "Admin Hazza Bike",
      username: "admin",
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin", 10),
    },
  });

  if (created) {
    console.log("Akun admin default dibuat (username: admin)");
  }
}

// Dijalankan sekali; kalau gagal, dicoba lagi pada request berikutnya.
let dbReady = null;
function ensureDatabase() {
  if (!dbReady) {
    dbReady = initDatabase().catch((err) => {
      dbReady = null;
      throw err;
    });
  }
  return dbReady;
}

// Setiap request menunggu database siap (penting di Vercel, yang tidak punya tahap start server).
app.use(async (req, res, next) => {
  try {
    await ensureDatabase();
    next();
  } catch (err) {
    console.error("Database belum siap:", err);
    res.status(503).json({ message: "Database belum bisa dihubungi, coba lagi sebentar" });
  }
});

// Router yang diimpor secara dinamis. Tambahkan nama baru di sini bila perlu.
const arr_router = [
  "auth",
  "sepeda",
  "pelanggan",
  "penyewaan",
  "pengembalian",
  "riwayat",
  "dashboard",
];

const routers = {};
arr_router.forEach((name) => {
  routers[name] = require(`./router/router_${name}`);
});

Object.keys(routers).forEach((routerKey) => {
  app.use("/", routers[routerKey]);
});

// Di laptop dan Render: jalankan server seperti biasa.
// Di Vercel: Vercel memakai `app` yang diekspor di bawah, tanpa app.listen.
if (!process.env.VERCEL) {
  ensureDatabase()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server berjalan di http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error("Error saat bootstrap server:", err);
    });
}

module.exports = app;
