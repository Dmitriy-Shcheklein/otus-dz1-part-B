const express = require('express');
const axios = require('axios');
const { authenticateToken } = require('../middleware/auth');
const { validateDialogSend, validateDialogUserId, validateDialogList } = require('../middleware/validation');
const dialogConfig = require('../config/dialogService');

const router = express.Router();

// POST /dialog/{user_id}/send
router.post('/:user_id/send', authenticateToken, validateDialogUserId, validateDialogSend, async (req, res, next) => {
  try {
    const { user_id } = req.params;
    const { text } = req.body;
    const authToken = req.headers.authorization; // Get JWT token from headers
    
    // Proxy request to dialog-service
    const response = await axios.post(
      `${dialogConfig.baseURL}/dialog/${user_id}/send`,
      { text },
      {
        headers: {
          'Authorization': authToken,
          'Content-Type': 'application/json'
        },
        timeout: dialogConfig.timeout
      }
    );
    
    // Return response from dialog-service
    res.status(response.status).json(response.data);
    
  } catch (error) {
    // Handle proxy errors
    if (error.response) {
      // Dialog service returned an error
      res.status(error.response.status).json(error.response.data);
    } else if (error.request) {
      // Network error - dialog service unreachable
      res.status(503).json({
        message: 'Dialog service is temporarily unavailable'
      });
    } else {
      // Other error
      next(error);
    }
  }
});

// GET /dialog/{user_id}/list
router.get('/:user_id/list', authenticateToken, validateDialogUserId, validateDialogList, async (req, res, next) => {
  try {
    const { user_id } = req.params;
    const authToken = req.headers.authorization;
    const queryParams = req.query; // limit, offset
    
    // Proxy request to dialog-service
    const response = await axios.get(
      `${dialogConfig.baseURL}/dialog/${user_id}/list`,
      {
        headers: {
          'Authorization': authToken
        },
        params: queryParams,
        timeout: dialogConfig.timeout
      }
    );
    
    // Return response from dialog-service
    res.status(response.status).json(response.data);
    
  } catch (error) {
    // Handle proxy errors
    if (error.response) {
      // Dialog service returned an error
      res.status(error.response.status).json(error.response.data);
    } else if (error.request) {
      // Network error - dialog service unreachable
      res.status(503).json({
        message: 'Dialog service is temporarily unavailable'
      });
    } else {
      // Other error
      next(error);
    }
  }
});

// GET /dialog/list - Get list of all dialogs for current user
router.get('/list', authenticateToken, validateDialogList, async (req, res, next) => {
  try {
    const authToken = req.headers.authorization;
    const queryParams = req.query; // limit, offset
    
    // Proxy request to dialog-service
    const response = await axios.get(
      `${dialogConfig.baseURL}/dialog/list`,
      {
        headers: {
          'Authorization': authToken
        },
        params: queryParams,
        timeout: dialogConfig.timeout
      }
    );
    
    // Return response from dialog-service
    res.status(response.status).json(response.data);
    
  } catch (error) {
    // Handle proxy errors
    if (error.response) {
      // Dialog service returned an error
      res.status(error.response.status).json(error.response.data);
    } else if (error.request) {
      // Network error - dialog service unreachable
      res.status(503).json({
        message: 'Dialog service is temporarily unavailable'
      });
    } else {
      // Other error
      next(error);
    }
  }
});

module.exports = router;
