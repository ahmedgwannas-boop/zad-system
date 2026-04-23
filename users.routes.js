const express = require('express');
const router = express.Router();
const { getUsers } = require('./users.controller');

// GET /users
router.get('/', getUsers);

module.exports = router;