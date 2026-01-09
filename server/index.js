const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); // Allow all origins (safest for dynamic client ports)
app.use(express.json());

// Logger
app.use((req, res, next) => {
    console.log(`REQ: ${req.method} ${req.url}`);
    next();
});

// Serve static files from 'uploads' directory
const path = require('path');
const uploadsDir = path.join(__dirname, 'uploads');
console.log("Serving static files from:", uploadsDir);
app.use('/uploads', express.static(uploadsDir));

// Basic Route to check health
app.get('/', (req, res) => {
  res.send('Rastro API is running');
});

// Import API routes (to be created)
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
