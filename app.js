require('dotenv').config();

const express = require('express');
const db = require('./config/db');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 8080;
db.connectDB();
app.use(express.json());


app.use('/', authRoutes);


app.use((req, res) => res.status(404).json({ message: 'Route not found' }));


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
