import OpenAI from 'openai';
import Product from '../models/Product.js';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const getAISuggestion = async (query) => {
  const completion = await openai.chat.completions.create({
    messages: [
      {
        role: 'user',
        content: `Gợi ý 3 sản phẩm giày dép phù hợp với: ${query}. Trả về JSON array với tên và lý do.`,
      },
    ],
    model: 'gpt-4o-mini',
  });

  const aiResponse = JSON.parse(completion.choices[0].message.content || '[]');
  const products = await Product.find({ category: { $regex: query, $options: 'i' } }).limit(3);

  return { aiSuggestion: aiResponse, relatedProducts: products };
};

export { getAISuggestion };