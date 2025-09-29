'use strict';
const msalService = require('../services/msalService');
const config = require('../config');
const pkce = require('../utils/pkceUtil');

exports.login = async (req, res) => {
  try {
    const url = await msalService.getAuthUrl();
    res.redirect(url);
  } catch (err) { res.status(500).send(err.message); }
};

exports.pkce = async (req, res) => {
  if (!config.ENABLE_PKCE) return res.status(400).send('PKCE disabled.');
  const verifier = pkce.generateCodeVerifier(64);
  const challenge = pkce.generateCodeChallenge(verifier);
  req.session.codeVerifier = verifier;
  try {
    const url = await msalService.getAuthUrl({ codeChallenge: challenge, codeChallengeMethod: 'S256' });
    res.redirect(url);
  } catch (err) { res.status(500).send(err.message); }
};

exports.callback = async (req, res) => {
  try {
    const tokenRes = await msalService.acquireTokenByCode(req);
    req.session.account = tokenRes.account;
    req.session.accessToken = tokenRes.accessToken;
    res.send(`<p>Signed in as ${tokenRes.account.username}</p><p><a href="/">Home</a></p>`);
  } catch (err) { res.status(500).send('Token failed: ' + err.message); }
};

exports.signout = (req, res) => {
  req.session.destroy(() => res.send('Signed out.'));
};
