const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// DB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/votex')
  .then(() => console.log('VOTEX MongoDB Connected...'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
// app.use('/api/elections', require('./routes/elections'));
// app.use('/api/candidates', require('./routes/candidates'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`VOTEX Server running on port ${PORT}`));
