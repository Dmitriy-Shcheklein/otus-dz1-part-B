const express = require('express');
const User = require('../models/User');
const { validateRegister, validateUserId, validateSearch } = require('../middleware/validation');

const router = express.Router();

// POST /user/register
router.post('/register', validateRegister, async (req, res, next) => {
  try {
    const { first_name, second_name, birthdate, biography, city, password } = req.body;
    
    // Create user in database
    const userId = await User.create({
      first_name,
      second_name,
      birthdate,
      biography: biography || '',
      city: city || '',
      password
    });
    
    // Return success response according to OpenAPI spec
    res.status(200).json({
      user_id: userId
    });
    
  } catch (error) {
    next(error);
  }
});

// GET /user/get/{id}
router.get('/get/:id', validateUserId, async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Get user data (without password)
    const user = await User.findByIdPublic(id);
    
    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }
    
    // Return user data according to OpenAPI spec
    res.status(200).json({
      id: user.id,
      first_name: user.first_name,
      second_name: user.second_name,
      birthdate: user.birthdate,
      biography: user.biography,
      city: user.city
    });
    
  } catch (error) {
    next(error);
  }
});

// GET /user/search
router.get('/search', validateSearch, async (req, res, next) => {
  try {
    const { first_name, last_name } = req.query;
    
    // Search users by first and last name
    const users = await User.search(first_name, last_name);
    
    // Format response according to OpenAPI spec
    const formattedUsers = users.map(user => ({
      id: user.id,
      first_name: user.first_name,
      second_name: user.second_name,
      birthdate: user.birthdate,
      biography: user.biography,
      city: user.city
    }));
    
    // Return search results
    res.status(200).json(formattedUsers);
    
  } catch (error) {
    next(error);
  }
});

module.exports = router;

