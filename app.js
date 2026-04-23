const express = require('express');
const cors = require('cors');
const { testConnection } = require('./db');
const authRoutes = require('./auth.routes');
const usersRoutes = require('./users.routes');
const restaurantsRoutes = require('./restaurants.routes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
app.use('/restaurants', restaurantsRoutes);

// Route اختبار
app.get('/', (req, res) => {
    res.json({ message: 'السيرفر شغال', status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    testConnection();
});