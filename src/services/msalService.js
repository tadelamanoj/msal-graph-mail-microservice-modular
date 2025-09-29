'use strict';
const msal = require('@azure/msal-node');
const config = require('../config');
const logger = require('../logger');

const msalConfig = {
  auth: {
    clientId: config.CLIENT_ID,
    authority: `https://login.microsoftonline.com/${config.TENANT_ID}`,
    clientSecret: config.CLIENT_SECRET || undefined
  }
};

const cca = new msal.ConfidentialClientApplication(msalConfig);
const SCOPES = ["User.Read", "offline_access", "Mail.ReadWrite", "Mail.Send"];

async function getAuthUrl(opts = {}) {
  const params = { scopes: SCOPES, redirectUri: config.REDIRECT_URI, ...opts };
  return cca.getAuthCodeUrl(params);
}

async function acquireTokenByCode(req) {
  const tokenRequest = { code: req.query.code, scopes: SCOPES, redirectUri: config.REDIRECT_URI };
  if (req.session && req.session.codeVerifier) {
    tokenRequest.codeVerifier = req.session.codeVerifier;
    delete req.session.codeVerifier;
  }
  return cca.acquireTokenByCode(tokenRequest);
}

async function acquireTokenByClientCredential() {
  return cca.acquireTokenByClientCredential({ scopes: ["https://graph.microsoft.com/.default"] });
}

module.exports = { getAuthUrl, acquireTokenByCode, acquireTokenByClientCredential };
