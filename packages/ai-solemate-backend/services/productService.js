import Product from '../models/Product.js';

const getProducts = async () => {
  return Product.find().sort({ createdAt: -1 });
};

const createProduct = async (data) => {
  const product = new Product(data);
  await product.save();
  return product;
};

export { getProducts, createProduct };