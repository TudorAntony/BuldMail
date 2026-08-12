require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const mailRoutes = require('./routes/mailRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/mail', mailRoutes);

connectDB();

const PORT = process.env.PORT || 5050;

if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;