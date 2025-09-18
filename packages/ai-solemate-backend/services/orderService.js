import Order from '../models/Order.js';

const createOrder = async (data, userId) => {
  const order = new Order({ ...data, userId });
  await order.save();
  return order;
};

const getUserOrders = async (userId) => {
  return Order.find({ userId }).populate('products.productId');
};

export { createOrder, getUserOrders };