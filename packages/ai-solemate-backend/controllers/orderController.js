import { validateOrder } from '../middleware/validation.js';
import * as orderService from '../services/orderService.js';

const createOrder = async (req, res) => {
  try {
    const { error } = validateOrder.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const order = await orderService.createOrder(req.body, req.user.id);
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const orders = await orderService.getUserOrders(req.user.id);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

export { createOrder, getUserOrders };