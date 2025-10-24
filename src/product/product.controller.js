// Layer untuk handle request dan response
// Biasanya juga handle validasi body
// seperti PELAYAN di restoran

import express from "express";
import { prisma } from "../db/index.js";
import {
  createProduct,
  deleteProductById,
  editProductById,
  getAllProducts,
  getProductById,
} from "./product.service.js";

const router = express.Router();

router.get("/", async (req, res) => {
  // findMany() === SELECT * FROM product
  // await digunakan untuk menunggu hasil dari operasi product baru send dilakukan
  const products = await getAllProducts();
  // products akan berisi array of object yang merupakan data dari tabel product
  res.send({ message: "Berhasil mengambil data produk", data: products });
});

// pr get product berdasarkan id
router.get("/:id", async (req, res) => {
  try {
    
    const productId = parseInt(req.params.id);
    const product = await getProductById(productId);

    res.send({
      message: "get product by id success",
      data: product,
    });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

router.post("/", async (req, res) => {
  try {
    const newProductData = req.body;
    const product = await createProduct(newProductData);

    res.status(201).send({
      message: "data berhasil di kirim",
      data: product,
    });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

// idnya nnti kita harus kirim pada saat fetch atau pemanggilan si endpointnya
router.delete("/:id", async (req, res) => {
  try {
    // kita dapetin idnya dulu
    const productId = parseInt(req.params.id); // string  // lalu kita ubah ke integer
    await deleteProductById(productId);
    res.send("data product berhasil di hapus");
  } catch (error) {
    res.status(400).send(error.message);
  }
});

router.put("/:id", async (req, res) => {
  const productsId = req.params.id;
  const productsData = parseInt(req.body);

  // kalau bener tidak ada datanya, yaudah jadi true
  // ini yang membuat perbedaan antara put dan patch, kalau put fields harus di isi semua
  if (
    !(
      productsData.name &&
      productsData.price &&
      productsData.description &&
      productsData.imageUrl
    )
  ) {
    return res.status(400).send("Some fields are missing");
  }

  const product = await editProductById(productsId, productsData);
  res.send({
    message: "data berhasil di update",
    data: product,
  });
});


router.patch("/:id", async (req, res) => {
  try {
    const productsId = req.params.id;
    const productsData = parseInt(req.body);

    const product = await editProductById(productsId, productsData);
    res.send({
      message: "data berhasil di update",
      data: product,
    });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

export default router;
