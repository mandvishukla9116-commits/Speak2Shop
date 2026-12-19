import { orders } from "../data/store.js";

export function getOrders(req, res) {
  const userOrders = orders.filter((order) => order.userId === req.user.id || req.user.role === "admin");
  return res.json({ orders: userOrders });
}

export function createOrder(req, res) {
  const { items = [], total = 0, address = {} } = req.body || {};

  if (!Array.isArray(items) || !items.length) {
    return res.status(400).json({ message: "Order items are required." });
  }

  const order = {
    id: `SS-${Date.now()}`,
    userId: req.user.id,
    createdAt: new Date().toISOString(),
    status: "Order placed",
    items,
    total: Number(total) || 0,
    address,
  };

  orders.unshift(order);

  return res.status(201).json({
    message: "Order placed successfully.",
    order,
  });
}
