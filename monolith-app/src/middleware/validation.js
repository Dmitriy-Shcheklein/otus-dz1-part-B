const Joi = require('joi');

const registerSchema = Joi.object({
  first_name: Joi.string().required().max(100),
  second_name: Joi.string().required().max(100),
  birthdate: Joi.date().iso().required(),
  biography: Joi.string().max(1000).allow(''),
  city: Joi.string().max(100).allow(''),
  password: Joi.string().required().min(6).max(100)
});

const loginSchema = Joi.object({
  id: Joi.string().required(),
  password: Joi.string().required()
});

const userIdSchema = Joi.string().uuid().required();

const searchSchema = Joi.object({
  first_name: Joi.string().required().max(100),
  last_name: Joi.string().required().max(100)
});

const validateRegister = (req, res, next) => {
  const { error } = registerSchema.validate(req.body);
  
  if (error) {
    return res.status(400).json({
      message: 'Invalid input data',
      details: error.details[0].message
    });
  }
  
  next();
};

const validateLogin = (req, res, next) => {
  const { error } = loginSchema.validate(req.body);
  
  if (error) {
    return res.status(400).json({
      message: 'Invalid input data',
      details: error.details[0].message
    });
  }
  
  next();
};

const validateUserId = (req, res, next) => {
  const { error } = userIdSchema.validate(req.params.id);
  
  if (error) {
    return res.status(400).json({
      message: 'Invalid user ID format',
      details: error.details[0].message
    });
  }
  
  next();
};

const validateSearch = (req, res, next) => {
  const { error } = searchSchema.validate(req.query);
  
  if (error) {
    return res.status(400).json({
      message: 'Invalid search parameters',
      details: error.details[0].message
    });
  }
  
  next();
};

const postCreateSchema = Joi.object({
  text: Joi.string().required().max(5000)
});

const validatePostCreate = (req, res, next) => {
  const { error } = postCreateSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: 'Invalid post data',
      details: error.details[0].message
    });
  }
  next();
};

const postUpdateSchema = Joi.object({
  id: Joi.string().uuid().required(),
  text: Joi.string().required().max(5000)
});

const validatePostUpdate = (req, res, next) => {
  const { error } = postUpdateSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: 'Invalid post data',
      details: error.details[0].message
    });
  }
  next();
};

const postIdSchema = Joi.string().uuid().required();

const validatePostId = (req, res, next) => {
  const { error } = postIdSchema.validate(req.params.id);
  if (error) {
    return res.status(400).json({
      message: 'Invalid post ID format',
      details: error.details[0].message
    });
  }
  next();
};

// Dialog validation schemas
const dialogSendSchema = Joi.object({
  text: Joi.string().required().max(5000).min(1)
});

const validateDialogSend = (req, res, next) => {
  const { error } = dialogSendSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: 'Invalid message data',
      details: error.details[0].message
    });
  }
  next();
};

const validateDialogUserId = (req, res, next) => {
  const { error } = userIdSchema.validate(req.params.user_id);
  if (error) {
    return res.status(400).json({
      message: 'Invalid user ID format',
      details: error.details[0].message
    });
  }
  next();
};

const dialogListSchema = Joi.object({
  limit: Joi.number().integer().min(1).max(100).default(20),
  offset: Joi.number().integer().min(0).default(0)
});

const validateDialogList = (req, res, next) => {
  const { error } = dialogListSchema.validate(req.query);
  if (error) {
    return res.status(400).json({
      message: 'Invalid query parameters',
      details: error.details[0].message
    });
  }
  next();
};

module.exports = { 
  validateRegister, 
  validateLogin, 
  validateUserId, 
  validateSearch, 
  validatePostCreate, 
  validatePostUpdate, 
  validatePostId,
  validateDialogSend,
  validateDialogUserId,
  validateDialogList
};
