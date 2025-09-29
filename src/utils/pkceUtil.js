'use strict';
const crypto = require('crypto');

function base64UrlEncode(buffer) {
  return buffer.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function generateCodeVerifier(len = 64) {
  return base64UrlEncode(crypto.randomBytes(len));
}

function generateCodeChallenge(verifier) {
  const hash = crypto.createHash('sha256').update(verifier).digest();
  return base64UrlEncode(hash);
}

module.exports = { generateCodeVerifier, generateCodeChallenge };
