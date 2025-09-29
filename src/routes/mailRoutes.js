'use strict';
const express = require('express');
const router = express.Router();
const mailCtrl = require('../controllers/mailController');

router.get('/unread', (req, res) => {
  if (req.baseUrl.startsWith('/delegated')) return mailCtrl.unreadDelegated(req, res);
  return mailCtrl.unreadApp(req, res);
});

router.get('/otps', (req, res) => {
  return mailCtrl.otpsApp(req, res);
});

router.patch('/:id/read', mailCtrl.markRead);
router.delete('/:id', mailCtrl.deleteMsg);
router.post('/send', mailCtrl.send);

module.exports = router;
