## 🧱 Penjelasan Singkat: Layered Architecture di Express.js 

Layered Architecture itu cara kita menyusun folder dan file aplikasi supaya lebih terstruktur, mudah dikembangkan, dan gampang dirawat.
Bayangkan seperti bangunan bertingkat — tiap “lantai” punya tanggung jawab sendiri.

## 📂 Struktur Folder (Contoh)
``` jsx
src/
 ┣ routes/
 ┃ ┗ userRoutes.js
 ┣ controllers/
 ┃ ┗ userController.js
 ┣ services/
 ┃ ┗ userService.js
 ┣ repositories/
 ┃ ┗ userRepository.js
 ┣ utils/
 ┃ ┗ prismaClient.js
 ┣ app.js
 ┗ prisma/
   ┗ schema.prisma

```
## 🧩 1. Routes (Pintu Masuk Aplikasi)

Semua permintaan dari user (client) masuk lewat sini.

Routes menentukan ke controller mana permintaan dikirim.

## 📄 routes/userRoutes.js
``` jsx
import express from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.delete("/:id", deleteUser);

export default router;

```

## ⚙️ 2. Controller (Pengatur Alur)

Controller seperti penghubung antara routes dan logika bisnis.

Dia menerima request dari routes dan dia juga biasanya juga handle validasi body, lalu memanggil fungsi di service.

## 📄 controllers/userController.js
``` jsx
import * as userService from "../services/userService.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const newUser = await userService.createUser(req.body);
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);
    res.json({ message: "User berhasil dihapus" });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

```
## 🧠 3. Service (Logika Utama Aplikasi)

Service adalah otak utama aplikasi.

Di sini semua aturan dan logika bisnis dikerjakan (misalnya validasi, perhitungan, dll).

## 📄 services/userService.js
``` jsx
import * as userRepository from "../repositories/userRepository.js";

export const getAllUsers = async () => {
  return await userRepository.findAll();
};

export const getUserById = async (id) => {
  const user = await userRepository.findById(id);
  if (!user) throw new Error("User tidak ditemukan");
  return user;
};

export const createUser = async (data) => {
  if (!data.name || !data.email || !data.password) {
    throw new Error("Semua field wajib diisi");
  }
  return await userRepository.create(data);
};

export const deleteUser = async (id) => {
  return await userRepository.remove(id);
};

```
## 🗄️ 4. Repository (Akses Database)

Repository bertugas berkomunikasi langsung dengan database.

Service cukup memanggil repository tanpa tahu cara kerja database-nya.

## 📄 repositories/userRepository.js
``` jsx
import { prisma } from "../utils/prismaClient.js";

export const findAll = async () => {
  return await prisma.user.findMany();
};

export const findById = async (id) => {
  return await prisma.user.findUnique({
    where: { id: Number(id) },
  });
};

export const create = async (data) => {
  return await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: data.password,
    },
  });
};

export const remove = async (id) => {
  return await prisma.user.delete({
    where: { id: Number(id) },
  });
};

```

## 🧰 5. Model Prisma (Struktur Data)

Model mendefinisikan bentuk data di database.

Misalnya, user punya name, email, dan password.

## 📄 prisma/schema.prisma
``` jsx
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

model User {
  id       Int     @id @default(autoincrement())
  name     String
  email    String  @unique
  password String
  createdAt DateTime @default(now())
}
```

## 📄 .env
Menyimpan URL database
``` jsx
DATABASE_URL="mysql://root:password@localhost:3306/layered_db"
```

📄 utils/prismaClient.js
Digunakan untuk berinteraksi dengan database
``` jsx
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
```

## 🚀 6. App.js (Tempat Menyatukan Semua)

Terakhir, app.js menggabungkan semua layer jadi satu aplikasi utuh.

## 📄 app.js
``` jsx
import express from "express";
import userRoutes from "./routes/userRoutes.js";

const app = express();

// .use artinya == menyuruh Express untuk memakai sesuatu di aplikasi ini
// .use() = memasang sesuatu (seperti middleware atau router) ke dalam aplikasi Express.

// Gunakan middleware ini untuk semua request
app.use(express.json());   // express.json() berfungsi supaya Express bisa membaca data JSON dari body request.Jadi setiap kali user mengirim data (pakai POST, PUT, dsb), Express bisa langsung paham isi datanya.

// Gunakan userRoutes untuk semua alamat (route) yang diawali /users
app.use("/users", userRoutes);

app.get("/", (req, res) => {
  res.send("API Layered Architecture dengan Prisma MySQL");
});

app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});

```
## 🧭 Alur Sederhana
``` jsx
Client → Routes → Controller → Service → Repository → Database
                          ↓
                      Response
```

## 🎯 Kenapa Pakai Layered Architecture?

✅ Kode lebih teratur dan mudah dibaca

✅ Tiap bagian punya tanggung jawab sendiri

✅ Gampang dikembangkan atau diganti tanpa ganggu bagian lain

✅ Cocok buat tim kerja dan project besar
