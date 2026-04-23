const express = require('express');
const router = express.Router();
const { getRestaurants } = require('./restaurants.controller');

// GET /restaurants
router.get('/', getRestaurants);

module.exports = router;