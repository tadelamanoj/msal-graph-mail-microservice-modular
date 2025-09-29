'use strict';
const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/authController');

router.get('/login', authCtrl.login);
router.get('/pkce', authCtrl.pkce);
router.get('/callback', authCtrl.callback);
router.get('/signout', authCtrl.signout);

module.exports = router;
