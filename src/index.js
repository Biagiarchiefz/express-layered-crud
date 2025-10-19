import express from 'express';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
// import pkg from '@prisma/client';
// const { PrismaClient } = pkg;


// di dalam variable prisma ini terdapat method-method untuk berinteraksi dengan database kita
const prisma = new PrismaClient();
dotenv.config();

const app = express();
const PORT = process.env.PORT;

// get merupakan http method untuk mengambil data dari server
app.get('/api', (req, res) => {
  res.send('Selamat datang di API kamiiii!');

  // prisma.$executeRaw`SELECT 1`; // contoh penggunaan prisma untuk menjalankan query mentah

});

app.get('/products', async (req, res) => {
  const products = await prisma.product.findMany(); 
  res.send(products);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});