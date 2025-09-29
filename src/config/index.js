'use strict';
module.exports = {
  CLIENT_ID: process.env.CLIENT_ID || '',
  CLIENT_SECRET: process.env.CLIENT_SECRET || '',
  TENANT_ID: process.env.TENANT_ID || 'common',
  REDIRECT_URI: process.env.REDIRECT_URI || 'http://localhost:3000/auth/callback',
  SESSION_SECRET: process.env.SESSION_SECRET || 'keyboard-cat',
  PORT: process.env.PORT || 3000,
  ENABLE_PKCE: (process.env.ENABLE_PKCE || 'false').toLowerCase() === 'true',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info'
};
