'use strict';
const msalService = require('../services/msalService');

exports.appToken = async (req, res) => {
  try {
    const token = await msalService.acquireTokenByClientCredential();
    return res.json(token);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
