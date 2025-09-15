import logger from './logger.js';

export const sendSuccess = (res, data, message = 'Success', statusCode = 200) => {
  const response = {
    success: true,
    message,
    ...data
  };
  
  logger.info(`Success Response: ${message}`, { statusCode, data });
  return res.status(statusCode).json(response);
};

export const sendError = (res, error, message = 'Internal Server Error', statusCode = 500) => {
  const response = {
    success: false,
    error: message
  };

  logger.error(`Error Response: ${message}`, { 
    statusCode, 
    error: error?.message || error,
    stack: error?.stack 
  });
  
  return res.status(statusCode).json(response);
};

export const handleAsyncError = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};