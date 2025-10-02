require('dotenv').config();
const express = require('express');
const instagramRoutes = require('./src/routes/instagram.js');
const { initializeInstagramClient } = require('./src/middleware/instagramClient.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(initializeInstagramClient); // Attach IgApiClient to req.ig

// Routes
app.use('/api/instagram', instagramRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});