require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const itemsRouter = require('./routes/items');
app.use('/api/items', itemsRouter);
const authRouter = require('./routes/auth');
app.use('/api/auth', authRouter);
const profileRouter = require('./routes/profile');
app.use('/api/profile', profileRouter);

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

async function start() {
  if (!MONGO_URI) {
    console.error('MONGO_URI not set in environment. Exiting.');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI, { family: 4 });
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  }
}

start();

module.exports = app;
