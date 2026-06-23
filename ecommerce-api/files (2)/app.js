const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

// Read and write JSON files
function readFile(file) {
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}
function saveFile(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// PRODUCTS

// Get all products
app.get("/products", (req, res) => {
  const products = readFile("products.json");
  res.json(products);
});

// Get product by id
app.get("/product/:id", (req, res) => {
  const products = readFile("products.json");
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// Get product by name
app.get("/product/name/:name", (req, res) => {
  const products = readFile("products.json");
  const product = products.find(p => p.name.toLowerCase() == req.params.name.toLowerCase());
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// Add new product
app.post("/products", (req, res) => {
  const products = readFile("products.json");
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price,
    stock: req.body.stock,
    category: req.body.category
  };
  products.push(newProduct);
  saveFile("products.json", products);
  res.json({ message: "Product added", data: newProduct });
});

// USERS 

// Get all users
app.get("/users", (req, res) => {
  const users = readFile("users.json");
  res.json(users);
});

// Get user by id
app.get("/user/:id", (req, res) => {
  const users = readFile("users.json");
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// Get user by name
app.get("/user/name/:name", (req, res) => {
  const users = readFile("users.json");
  const user = users.find(u => u.name.toLowerCase() == req.params.name.toLowerCase());
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// Add new user
app.post("/users", (req, res) => {
  const users = readFile("users.json");
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email,
    city: req.body.city
  };
  users.push(newUser);
  saveFile("users.json", users);
  res.json({ message: "User added", data: newUser });
});

// ORDERS 

// Get all orders
app.get("/orders", (req, res) => {
  const orders = readFile("orders.json");
  res.json(orders);
});

// Place a new order
app.post("/orders", (req, res) => {
  const users = readFile("users.json");
  const products = readFile("products.json");
  const orders = readFile("orders.json");

  const user = users.find(u => u.id == req.body.userId);
  const product = products.find(p => p.id == req.body.productId);

  if (!user) return res.status(404).json({ message: "User not found" });
  if (!product) return res.status(404).json({ message: "Product not found" });

  // Reduce stock
  product.stock -= req.body.quantity;
  saveFile("products.json", products);

  // Save order
  const newOrder = {
    orderId: Date.now(),
    userId: user.id,
    userName: user.name,
    productId: product.id,
    productName: product.name,
    quantity: req.body.quantity,
    totalPrice: product.price * req.body.quantity
  };
  orders.push(newOrder);
  saveFile("orders.json", orders);

  res.json({ message: "Order placed", data: newOrder });
});

// Cancel order - also restores product stock
app.delete("/order/cancel/:orderId", (req, res) => {
  const orders = readFile("orders.json");
  const orderIndex = orders.findIndex(o => o.orderId == req.params.orderId);

  if (orderIndex === -1) return res.status(404).json({ message: "Order not found" });

  const cancelled = orders[orderIndex];

  // Restore stock
  const products = readFile("products.json");
  const product = products.find(p => p.id == cancelled.productId);
  product.stock += cancelled.quantity;
  saveFile("products.json", products);

  // Remove order
  orders.splice(orderIndex, 1);
  saveFile("orders.json", orders);

  res.json({ message: "Order cancelled", data: cancelled });
});

// START SERVER 
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});