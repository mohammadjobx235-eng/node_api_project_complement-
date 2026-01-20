const express = require('express');
const router = express.Router();
const {register,login} = require('../controller/authController');

require('dotenv').config();

// /api/auth/register
router.post('/register', register);

// /api/auth/login
router.post('/login',login);

module.exports = router;