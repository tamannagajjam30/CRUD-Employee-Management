const db = require('./db');
const employeeRoutes = require('./routes/employees');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());

app.use(express.json());
app.use('/api/employees', employeeRoutes);

app.get('/', (req, res) => {
    res.send('Employee Management API is running!');
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});