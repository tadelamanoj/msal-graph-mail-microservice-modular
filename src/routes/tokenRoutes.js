'use strict';
const express = require('express');
const router = express.Router();
const tokenCtrl = require('../controllers/tokenController');

router.get('/app', tokenCtrl.appToken);

module.exports = router;
