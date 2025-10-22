const DialogMessage = require('../models/DialogMessage');
const User = require('../models/User');
const logger = require('../utils/logger');

class DialogController {
  static async sendMessage(req, res, next) {
    try {
      const { user_id } = req.params;
      const { text } = req.body;
      const fromUserId = req.user.userId;
      
      logger.info('Sending message', { 
        fromUserId, 
        toUserId: user_id, 
        messageLength: text.length 
      });
      
      // Check if target user exists
      const targetUser = await User.findById(user_id);
      if (!targetUser) {
        logger.warn('Target user not found', { targetUserId: user_id, fromUserId });
        return res.status(400).json({
          message: 'Target user not found'
        });
      }
      
      // Prevent sending message to yourself
      if (fromUserId === user_id) {
        logger.warn('Attempt to send message to self', { userId: fromUserId });
        return res.status(400).json({
          message: 'Cannot send message to yourself'
        });
      }
      
      // Create message in database
      const message = await DialogMessage.create(fromUserId, user_id, text);
      
      logger.info('Message sent successfully', { 
        messageId: message.id, 
        fromUserId, 
        toUserId: user_id 
      });
      
      // Return success response according to OpenAPI spec
      res.status(200).json({
        message: 'Message sent successfully'
      });
      
    } catch (error) {
      logger.error('Error sending message', { 
        error: error.message, 
        fromUserId: req.user?.userId, 
        toUserId: req.params.user_id 
      });
      next(error);
    }
  }

  static async getDialogMessages(req, res, next) {
    try {
      const { user_id } = req.params;
      const currentUserId = req.user.userId;
      
      logger.info('Getting dialog messages', { 
        currentUserId, 
        targetUserId: user_id 
      });
      
      // Check if target user exists
      const targetUser = await User.findById(user_id);
      if (!targetUser) {
        logger.warn('Target user not found for dialog', { 
          targetUserId: user_id, 
          currentUserId 
        });
        return res.status(400).json({
          message: 'Target user not found'
        });
      }
      
      // Get dialog messages between current user and target user
      const messages = await DialogMessage.getDialogMessages(currentUserId, user_id);
      
      logger.info('Dialog messages retrieved', { 
        messageCount: messages.length, 
        currentUserId, 
        targetUserId: user_id 
      });
      
      // Format response according to OpenAPI spec
      const formattedMessages = messages.map(message => ({
        from: message.from,
        to: message.to,
        text: message.text
      }));
      
      // Return dialog messages
      res.status(200).json(formattedMessages);
      
    } catch (error) {
      logger.error('Error getting dialog messages', { 
        error: error.message, 
        currentUserId: req.user?.userId, 
        targetUserId: req.params.user_id 
      });
      next(error);
    }
  }

  static async getDialogList(req, res, next) {
    try {
      const currentUserId = req.user.userId;
      const { limit = 20, offset = 0 } = req.query;
      
      logger.info('Getting dialog list', { 
        currentUserId, 
        limit: parseInt(limit), 
        offset: parseInt(offset) 
      });
      
      // Get list of dialogs for current user
      const dialogs = await DialogMessage.getDialogList(currentUserId);
      
      // Apply pagination
      const paginatedDialogs = dialogs.slice(offset, offset + parseInt(limit));
      
      logger.info('Dialog list retrieved', { 
        totalDialogs: dialogs.length, 
        returnedDialogs: paginatedDialogs.length, 
        currentUserId 
      });
      
      // Format response
      const formattedDialogs = paginatedDialogs.map(dialog => ({
        user_id: dialog.user_id,
        last_message_time: dialog.last_message_time
      }));
      
      res.status(200).json(formattedDialogs);
      
    } catch (error) {
      logger.error('Error getting dialog list', { 
        error: error.message, 
        currentUserId: req.user?.userId 
      });
      next(error);
    }
  }
}

module.exports = DialogController;
