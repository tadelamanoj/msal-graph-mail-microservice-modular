'use strict';
const fetch = require('node-fetch');

async function callGraph(endpoint, method='GET', accessToken, body) {
  const url = `https://graph.microsoft.com/v1.0${endpoint}`;
  const opts = { method, headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  const r = await fetch(url, opts);
  if (!r.ok) {
    const text = await r.text();
    const err = new Error(`Graph error ${r.status}: ${text}`);
    err.status = r.status;
    throw err;
  }
  if (r.status === 204) return null;
  return r.json();
}

module.exports = { callGraph };
