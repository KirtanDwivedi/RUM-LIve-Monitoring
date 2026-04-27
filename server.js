const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const PRODUCTS = [
  { id: 1, name: 'Quantum Headphones', price: 199.99, stock: 12 },
  { id: 2, name: 'Nebula Keyboard', price: 149.5, stock: 8 },
  { id: 3, name: 'Photon Mouse', price: 79.0, stock: 34 },
  { id: 4, name: 'Plasma Monitor 27"', price: 449.0, stock: 5 },
  { id: 5, name: 'Singularity Webcam', price: 119.0, stock: 22 }
];

const USERS = [
  { id: 'u_001', name: 'Ada Lovelace', email: 'ada@example.com' },
  { id: 'u_002', name: 'Alan Turing', email: 'alan@example.com' },
  { id: 'u_003', name: 'Grace Hopper', email: 'grace@example.com' }
];

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), ts: Date.now() });
});

// Products with random slight delay
app.get('/api/products', async (req, res) => {
  await sleep(200 + Math.random() * 300);
  res.json({ products: PRODUCTS, total: PRODUCTS.length });
});

// Users
app.get('/api/users', async (req, res) => {
  await sleep(150 + Math.random() * 200);
  res.json({ users: USERS });
});

// Flexible Slow API
app.get('/api/slow', async (req, res) => {
  const ms = Number(req.query.ms) || 5000;
  await sleep(ms);
  res.json({
    message: `Response delayed by ${ms}ms`,
    delayMs: ms,
    completedAt: new Date().toISOString()
  });
});

// Failure API
app.get('/api/fail', (req, res) => {
  const code = Number(req.query.code) || 500;
  res.status(code).json({
    error: `Simulated ${code} Error`,
    timestamp: new Date().toISOString()
  });
});

// Flaky API (50% success, 50% 500 error)
app.get('/api/flaky', async (req, res) => {
  await sleep(100 + Math.random() * 400);
  if (Math.random() < 0.5) {
    res.json({ status: 'success', message: 'Half the time this works' });
  } else {
    res.status(500).json({ status: 'error', message: 'Half the time this fails' });
  }
});

app.listen(PORT, () => {
  console.log(`RUM Playground running at http://localhost:${PORT}`);
});