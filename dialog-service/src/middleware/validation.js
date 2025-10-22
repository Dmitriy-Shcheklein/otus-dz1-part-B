const Joi = require('joi');
const logger = require('../utils/logger');

const validateDialogUserId = (req, res, next) => {
  const { user_id } = req.params;
  
  // Validate UUID format
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  
  if (!uuidRegex.test(user_id)) {
    logger.warn('Invalid user ID format', { user_id, ip: req.ip });
    return res.status(400).json({
      message: 'Invalid user ID format'
    });
  }
  
  next();
};

const validateDialogSend = (req, res, next) => {
  const schema = Joi.object({
    text: Joi.string()
      .min(1)
      .max(1000)
      .required()
      .messages({
        'string.empty': 'Message text cannot be empty',
        'string.min': 'Message text must be at least 1 character long',
        'string.max': 'Message text cannot exceed 1000 characters',
        'any.required': 'Message text is required'
      })
  });

  const { error } = schema.validate(req.body);
  
  if (error) {
    logger.warn('Validation error for dialog send', { 
      error: error.details[0].message, 
      ip: req.ip 
    });
    return res.status(400).json({
      message: error.details[0].message
    });
  }
  
  next();
};

const validateDialogList = (req, res, next) => {
  const schema = Joi.object({
    limit: Joi.number()
      .integer()
      .min(1)
      .max(100)
      .default(20)
      .messages({
        'number.base': 'Limit must be a number',
        'number.integer': 'Limit must be an integer',
        'number.min': 'Limit must be at least 1',
        'number.max': 'Limit cannot exceed 100'
      }),
    offset: Joi.number()
      .integer()
      .min(0)
      .default(0)
      .messages({
        'number.base': 'Offset must be a number',
        'number.integer': 'Offset must be an integer',
        'number.min': 'Offset cannot be negative'
      })
  });

  const { error } = schema.validate(req.query);
  
  if (error) {
    logger.warn('Validation error for dialog list', { 
      error: error.details[0].message, 
      ip: req.ip 
    });
    return res.status(400).json({
      message: error.details[0].message
    });
  }
  
  next();
};

module.exports = {
  validateDialogUserId,
  validateDialogSend,
  validateDialogList
};
