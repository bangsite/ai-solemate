import mongoose from 'mongoose';
import Product from '../models/Product.js';
import connectDB from '../src/config/database.js';

const seedProducts = async () => {
  try {
    await connectDB();

    const products = [
      {
        name: 'Nike Air Zoom Pegasus',
        description: 'Giày chạy bộ nhẹ, êm ái, phù hợp cho người mới.',
        price: 120,
        category: 'sneakers',
        stock: 50,
        aiTags: ['running', 'lightweight', 'nike'],
      },
      {
        name: 'Adidas Ultraboost',
        description: 'Giày chạy bộ cao cấp với đế Boost êm ái.',
        price: 180,
        category: 'sneakers',
        stock: 30,
        aiTags: ['running', 'premium', 'adidas'],
      },
      {
        name: 'Vans Old Skool',
        description: 'Giày casual phong cách, phù hợp streetwear.',
        price: 60,
        category: 'casual',
        stock: 100,
        aiTags: ['casual', 'streetwear', 'vans'],
      },
    ];

    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Products seeded successfully');
    process.exit();
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedProducts();