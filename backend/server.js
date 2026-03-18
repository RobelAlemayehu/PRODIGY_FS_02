const connectDB  = require('./config/db');
const express = require('express');

const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes')
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const PORT = process.env.PORT || 5000;


dotenv.config();

connectDB()

app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/employee', employeeRoutes)

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
})