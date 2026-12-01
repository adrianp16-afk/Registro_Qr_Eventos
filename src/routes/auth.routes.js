const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/auth.controller');
const { validateRequiredFields } = require('../middlewares/validate.middleware');

router.post('/register', validateRequiredFields(['name', 'email', 'password']), register);
router.post('/login', validateRequiredFields(['email', 'password']), login);

module.exports = router;