// Service layer bertujuan jandle business logic
import { deleteProduct, editProduct, findProducts, findProductsById, insertProduct } from "./product.repository.js";

export const getAllProducts = async () => {
  const products = await findProducts();
  return products;
};

export const getProductById = async (productId) => {

  const product = await findProductsById(productId);

  // kalau nilai variabel productsnya falsey makan akan true
  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

export const createProduct = async (newProductData) => {
  // method create menerima object, dalam object ada properti yang namanya data
  const product = await insertProduct(newProductData)
  return product;
};

export const deleteProductById = async (productId) => {
  await getProductById(productId);
  // delete data berdasarkan id yang dikirim
  await deleteProduct(productId)
};


export const editProductById = async (productsId, productsData) => {
  await getProductById(productsId);
   const product = await editProduct(productsId, productsData)
  // Jadi Prisma akan mencari produk berdasarkan id, lalu mengganti kolom name, price, description, dan imageUrl dengan nilai baru.
  return product;
}

