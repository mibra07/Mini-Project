// routes/auth.routes.js

const router = require('express').Router();
const { login, signup } = require('../controllers/auth.controller');

// router.post('/login', login);
// router.post('/signup', signup);
router.post('/login', login); // POST /api/auth/login
router.post('/signup', signup); // POST /api/auth/signup

module.exports = router;
