import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true }, // e.g., 'sneakers', 'boots'
    image: { type: String }, // URL hình ảnh
    stock: { type: Number, default: 0 },
    aiTags: [{ type: String }], // Tags AI: ['running', 'casual']
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);