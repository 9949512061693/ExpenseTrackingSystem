const express = require('express');
const authController = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected routes
router.use(protect);
router.get('/profile', authController.getProfile);
router.put('/profile', authController.updateProfile);
router.put('/update-password', authController.updatePassword);

module.exports = router;