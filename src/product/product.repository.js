// Berkomunikasi dengan database ( gudang / data akses )
// Dia yang tahu cara berhubungan dengan database — seperti Prisma, SQL, dsb.

import { prisma } from "../db/index.js";

export const findProducts = async () => {
  const product = await prisma.product.findMany();
  return product
} 

export const findProductsById = async (productId) => {
  const product = await prisma.product.findUnique({
    where: {
      id : productId
    }
  });

  return product
}

export const insertProduct = async (newProductData) => {
    // method create menerima object, dalam object ada properti yang namanya data
  const product = await prisma.product.create({
    data: {
      name: newProductData.name,
      price: newProductData.price,
      description: newProductData.description,
      imageUrl: newProductData.imageUrl,
    },
  });

  return product;
}


export const deleteProduct = async ( productId ) => {
  await prisma.product.delete({
    where: {
      id: parseInt(productId)
    }
  })
}

export const editProduct = async (productId, productsData) => {
  const product = await prisma.product.update({
    where: {
      id: parseInt(productId),
    },
    data: {
      // data → berisi nilai-nilai baru yang akan menggantikan data lama.
      name: productsData.name,
      price: productsData.price,
      description: productsData.description,
      imageUrl: productsData.imageUrl,
    },
  });

  return product
}
