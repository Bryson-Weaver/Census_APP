/**
 * Census Application - Express Server (Node.js)
 * ==============================================
 *
 * APPLICATION FLOW (MEAN Stack):
 *
 *   [Angular Client]  --HTTP-->  [Express Server]  --Mongoose-->  [MongoDB]
 *
 *   1. STARTUP: This file connects to MongoDB and starts the Express listener.
 *   2. MIDDLEWARE: JSON body parsing and CORS allow the Angular app to call the API.
 *   3. ROUTING:  /api/census routes are delegated to app/routes/census.js.
 *   4. CRUD:     Route handlers use the Census Mongoose model to read/write documents.
 *
 * Default ports:
 *   - API server: 8080
 *   - MongoDB:    27017 (database name: censusdb)
 */
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const censusRoutes = require('./app/routes/census');

const app = express();
const PORT = process.env.PORT || 8080;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/censusdb';

// Parse JSON request bodies from the Angular HttpClient
app.use(express.json());

// Allow cross-origin requests from the Angular dev server (port 4200)
app.use(cors());

// Mount Census CRUD routes under /api/census
app.use('/api/census', censusRoutes);

// Simple health check so you can verify the server is running
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Census API is running.' });
});

/**
 * Connect to MongoDB, then start listening for HTTP requests.
 * The server will not accept traffic until the database connection succeeds.
 */
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB at', MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Census API server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
