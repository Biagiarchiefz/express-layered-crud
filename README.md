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
 ┣ models/
 ┃ ┗ userModel.js
 ┗ app.js
```
## 🧩 1. Routes (Pintu Masuk Aplikasi)

Semua permintaan dari user (client) masuk lewat sini.

Routes menentukan ke controller mana permintaan dikirim.

## 📄 routes/userRoutes.js
``` jsx
import express from "express";
import { getAllUsers, createUser } from "../controllers/userController.js";

const router = express.Router();

router.get("/", getAllUsers);
router.post("/", createUser);

export default router;
```

## ⚙️ 2. Controller (Pengatur Alur)

Controller seperti penghubung antara routes dan logika bisnis.

Dia menerima request dari routes, lalu memanggil fungsi di service.

## 📄 controllers/userController.js
``` jsx
import * as userService from "../services/userService.js";

export const getAllUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
};

export const createUser = async (req, res) => {
  const newUser = await userService.createUser(req.body);
  res.status(201).json(newUser);
};
```
## 🧠 3. Service (Logika Utama Aplikasi)

Service adalah otak utama aplikasi.

Di sini semua aturan dan logika bisnis dikerjakan (misalnya validasi, perhitungan, dll).

## 📄 services/userService.js
``` jsx
import * as userRepository from "../repositories/userRepository.js";

export const getAllUsers = async () => {
  const users = await userRepository.findAll();
  return users;
};

export const createUser = async (data) => {
  if (!data.name || !data.email) {
    throw new Error("Name dan email wajib diisi!");
  }
  return await userRepository.create(data);
};
```
## 🗄️ 4. Repository (Akses Database)

Repository bertugas berkomunikasi langsung dengan database.

Service cukup memanggil repository tanpa tahu cara kerja database-nya.

## 📄 repositories/userRepository.js
``` jsx
import User from "../models/userModel.js";

export const findAll = async () => {
  return await User.find();
};

export const create = async (data) => {
  const user = new User(data);
  return await user.save();
};
```

## 🧰 5. Model (Struktur Data)

Model mendefinisikan bentuk data di database.

Misalnya, user punya name, email, dan password.

## 📄 models/userModel.js
``` jsx
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const User = mongoose.model("User", userSchema);
export default User;
```
## 🚀 6. App.js (Tempat Menyatukan Semua)

Terakhir, app.js menggabungkan semua layer jadi satu aplikasi utuh.

## 📄 app.js
``` jsx
import express from "express";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(express.json());
app.use("/users", userRoutes);

mongoose.connect("mongodb://localhost:27017/layereddb");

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
