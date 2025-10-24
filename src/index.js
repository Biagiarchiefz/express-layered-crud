import express from "express";
import dotenv from "dotenv";
// import { PrismaClient } from "@prisma/client"; // prisma client digunakan untuk berinteraksi dengan database
import productController from "./product/product.controller.js";


// // di dalam variable prisma ini terdapat method-method untuk berinteraksi dengan database kita
// const prisma = new PrismaClient();
dotenv.config();

const app = express();
const PORT = process.env.PORT;

// digunakan untuk agar server bisa menerima dan mambaca data JSON dari client.
app.use(express.json());

// get merupakan http method untuk mengambil data dari server
app.get("/api", (req, res) => {
  res.send("Selamat datang di API kamiiii!");

  // prisma.$executeRaw`SELECT 1`; // contoh penggunaan prisma untuk menjalankan query mentah/mentah
});



app.use("/products", productController);




app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


// app.get("/products", async (req, res) => {
//   // findMany() === SELECT * FROM product
//   // await digunakan untuk menunggu hasil dari operasi product baru send dilakukan
//   const products = await prisma.product.findMany();
//   // products akan berisi array of object yang merupakan data dari tabel product
//   res.send({ message: "Berhasil mengambil data produk", data: products });
// });

// // pr get product berdasarkan id
// app.get("/products/:id", async (req, res) => {
//   const productId = req.params.id;
//   const product = await prisma.product.findUnique({
//     where: {
//       id: parseInt(productId),
//     },
//   });

//   // kalau nilai variabel productsnya falsey makan akan true
//   if (!product) {
//     return res.send("product not found");
//   }
//   res.send(product);
// });

// app.post("/products", async (req, res) => {
//   const newProductData = req.body;
//   // method create menerima object, dalam object ada properti yang namanya data
//   const product = await prisma.product.create({
//     data: {
//       name: newProductData.name,
//       price: newProductData.price,
//       description: newProductData.description,
//       imageUrl: newProductData.imageUrl,
//     },
//   });

//   res.status(201).send({
//     message: "data berhasil di kirim",
//     data: product,
//   });
// });

// // idnya nnti kita harus kirim pada saat fetch atau pemanggilan si endpointnya
// app.delete("/products/:id", async (req, res) => {
//   // kita dapetin idnya dulu
//   const productId = req.params.id; // string

//   // delete data berdasarkan id yang dikirim
//   await prisma.product.delete({
//     where: {
//       id: parseInt(productId),
//     },
//   });

//   res.send("data product berhasil di hapus");
// });

// app.put("/products/:id", async (req, res) => {
//   const productsId = req.params.id;
//   const productsData = req.body;

//   // kalau bener tidak ada datanya, yaudah jadi true
//   if (
//     !(
//       productsData.name &&
//       productsData.price &&
//       productsData.description &&
//       productsData.imageUrl
//     )
//   ) {
//     return res.status(400).send("Some fields are missing");
//   }

//   const product = await prisma.product.update({
//     where: {
//       id: parseInt(productsId),
//     },
//     data: {
//       // data → berisi nilai-nilai baru yang akan menggantikan data lama.
//       name: productsData.name,
//       price: productsData.price,
//       description: productsData.description,
//       imageUrl: productsData.imageUrl,
//     },
//   });
//   // Jadi Prisma akan mencari produk berdasarkan id, lalu mengganti kolom name, price, description, dan imageUrl dengan nilai baru.

//   res.send({
//     message: "data berhasil di update",
//     data: product,
//   });
// });

// app.patch("products/:id", async (req, res) => {
//   const productsId = req.params.id;
//   const productsData = req.body;

//   const product = await prisma.product.update({
//     where: {
//       id: parseInt(productsId),
//     },
//     data: {
//       // data → berisi nilai-nilai baru yang akan menggantikan data lama.
//       name: productsData.name,
//       price: productsData.price,
//       description: productsData.description,
//       imageUrl: productsData.imageUrl,
//     },
//   });
//   // Jadi Prisma akan mencari produk berdasarkan id, lalu mengganti kolom name, price, description, dan imageUrl dengan nilai baru.

//   res.send({
//     message: "data berhasil di update",
//     data: product,
//   });
// });

