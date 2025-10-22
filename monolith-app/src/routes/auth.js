const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { validateLogin } = require('../middleware/validation');

const router = express.Router();

// POST /login
router.post('/login', validateLogin, async (req, res, next) => {
  try {
    const { id, password } = req.body;
    
    // Find user by ID
    const user = await User.findByIdWithPassword(id);
    
    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }
    
    // Verify password
    const isPasswordValid = await User.verifyPassword(password, user.password_hash);
    
    if (!isPasswordValid) {
      return res.status(400).json({
        message: 'Invalid credentials'
      });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id,
        firstName: user.first_name,
        lastName: user.second_name
      },
      process.env.JWT_SECRET || 'your-secret-key-here',
      { expiresIn: '24h' }
    );
    
    // Return success response according to OpenAPI spec
    res.status(200).json({
      token: token
    });
    
  } catch (error) {
    next(error);
  }
});

module.exports = router;

