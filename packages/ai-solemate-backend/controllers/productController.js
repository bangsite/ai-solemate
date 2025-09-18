import { validateProduct } from '../middleware/validation.js';
import * as productService from '../services/productService.js';

const getProducts = async (req, res) => {
  try {
    const products = await productService.getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

const createProduct = async (req, res) => {
  try {
    const { error } = validateProduct.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

export { getProducts, createProduct };