'use strict';
const winston = require('winston');
const config = require('./config');
const logger = winston.createLogger({
  level: config.LOG_LEVEL || 'info',
  transports: [ new winston.transports.Console({ format: winston.format.simple() }) ]
});
module.exports = logger;
