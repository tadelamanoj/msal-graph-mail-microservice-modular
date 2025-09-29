'use strict';
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const logger = require('./logger');
const config = require('./config');
const authRoutes = require('./routes/authRoutes');
const tokenRoutes = require('./routes/tokenRoutes');
const mailRoutes = require('./routes/mailRoutes');

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
  secret: config.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

app.get('/', (req, res) => res.send('<h3>MSAL Graph Mail Microservice (modular)</h3><ul><li>/auth/login</li><li>/auth/pkce</li><li>/token/app</li><li>/delegated/messages/unread</li><li>/app/messages/unread?user=...</li></ul>'));

app.use('/auth', authRoutes);
app.use('/token', tokenRoutes);
app.use('/delegated/messages', mailRoutes);
app.use('/app/messages', mailRoutes);

const PORT = config.PORT || 3000;
app.listen(PORT, () => logger.info(`Listening on http://localhost:${PORT}`));
module.exports = app;
