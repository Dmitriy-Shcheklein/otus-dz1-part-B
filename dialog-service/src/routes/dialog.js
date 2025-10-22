const express = require('express');
const DialogController = require('../controllers/dialogController');
const { authenticateToken } = require('../middleware/auth');
const { validateDialogUserId, validateDialogSend, validateDialogList } = require('../middleware/validation');

const router = express.Router();

// POST /dialog/{user_id}/send
router.post('/:user_id/send', 
  authenticateToken, 
  validateDialogUserId, 
  validateDialogSend, 
  DialogController.sendMessage
);

// GET /dialog/{user_id}/list
router.get('/:user_id/list', 
  authenticateToken, 
  validateDialogUserId, 
  validateDialogList,
  DialogController.getDialogMessages
);

// GET /dialog/list - Get list of all dialogs for current user
router.get('/list', 
  authenticateToken, 
  validateDialogList,
  DialogController.getDialogList
);

module.exports = router;
