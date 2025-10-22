const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error response
  let statusCode = 500;
  let message = 'Internal Server Error';
  let requestId = req.headers['x-request-id'] || 'unknown';

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Invalid input data';
  } else if (err.code === '23505') { // PostgreSQL unique constraint violation
    statusCode = 400;
    message = 'User already exists';
  } else if (err.code === '23502') { // PostgreSQL not null constraint violation
    statusCode = 400;
    message = 'Required field is missing';
  } else if (err.code === 'ECONNREFUSED') {
    statusCode = 503;
    message = 'Database connection failed';
  }

  const errorResponse = {
    message,
    request_id: requestId,
    code: statusCode
  };

  // Add retry-after header for 5xx errors
  if (statusCode >= 500) {
    res.set('Retry-After', '30');
  }

  res.status(statusCode).json(errorResponse);
};

module.exports = { errorHandler };

