module.exports = {
  baseURL: process.env.DIALOG_SERVICE_URL || 'http://localhost:3001',
  timeout: parseInt(process.env.DIALOG_SERVICE_TIMEOUT) || 5000,
  retries: parseInt(process.env.DIALOG_SERVICE_RETRIES) || 3,
  retryDelay: parseInt(process.env.DIALOG_SERVICE_RETRY_DELAY) || 1000,
  
  // Endpoints
  endpoints: {
    sendMessage: '/dialog/{user_id}/send',
    getDialogMessages: '/dialog/{user_id}/list',
    getDialogList: '/dialog/list'
  }
};
