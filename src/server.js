const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    name: 'node-api-demo',
    message: 'Welcome to the Node API demo',
    docs: 'See README.md for available endpoints'
  });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/api/v1/greeting', (req, res) => {
  const name = req.query.name || 'world';
  res.json({ message: `Hello, ${name}!` });
});

app.post('/api/v1/echo', (req, res) => {
  res.status(201).json({ received: req.body });
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(port, () => {
  console.log(`Node API demo listening on http://localhost:${port}`);
});
