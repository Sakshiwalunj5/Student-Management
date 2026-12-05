const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentdb';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API info route
app.get('/api', (req, res) => {
  res.json({
    message: 'Student REST API is running',
    endpoints: {
      create: 'POST /api/students',
      getAll: 'GET /api/students',
      getOne: 'GET /api/students/:id',
      update: 'PUT /api/students/:id',
      delete: 'DELETE /api/students/:id',
    },
  });
});

// API Routes
app.use('/api/students', studentRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Connect to MongoDB and start server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
  });
