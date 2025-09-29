'use strict';
const graph = require('../services/graphService');
const msalService = require('../services/msalService');

async function getAppToken() {
  const t = await msalService.acquireTokenByClientCredential();
  return t.accessToken || t.access_token || null;
}

function ensureSession(req) {
  return req.session && req.session.accessToken;
}

exports.unreadDelegated = async (req, res) => {
  if (!ensureSession(req)) return res.status(401).json({ error: 'Sign in via /auth/login' });
  try {
    const q = "/me/mailFolders/Inbox/messages?$filter=isRead+ne+true&$select=id,subject,from,receivedDateTime,bodyPreview&$top=50";
    const data = await graph.callGraph(q, 'GET', req.session.accessToken);
    res.json(data);
  } catch (err) { res.status(err.status || 500).json({ error: err.message }); }
};

exports.unreadApp = async (req, res) => {
  try {
    const user = req.query.user;
    if (!user) return res.status(400).json({ error: 'Provide ?user=' });
    const token = await getAppToken();
    const q = `/users/${encodeURIComponent(user)}/mailFolders/Inbox/messages?$filter=isRead+ne+true&$select=id,subject,from,receivedDateTime,bodyPreview&$top=50`;
    const data = await graph.callGraph(q, 'GET', token);
    res.json(data);
  } catch (err) { res.status(err.status || 500).json({ error: err.message }); }
};

exports.otpsApp = async (req, res) => {
  try {
    const user = req.query.user;
    if (!user) return res.status(400).json({ error: 'Provide ?user=' });
    const token = await getAppToken();
    const q = `/users/${encodeURIComponent(user)}/mailFolders/Inbox/messages?$filter=isRead+ne+true&$select=id,subject,bodyPreview,receivedDateTime&$top=50`;
    const data = await graph.callGraph(q, 'GET', token);
    const messages = data.value || [];
    const codeRegex = /\b(\d{4,8})\b/g;
    const otps = [];
    for (const m of messages) {
      const text = (m.subject||'') + '\n' + (m.bodyPreview||'');
      let match;
      while ((match = codeRegex.exec(text)) !== null) {
        otps.push({ messageId: m.id, code: match[1], subject: m.subject, receivedDateTime: m.receivedDateTime });
      }
    }
    res.json({ otps });
  } catch (err) { res.status(err.status || 500).json({ error: err.message }); }
};

exports.markRead = async (req, res) => {
  try {
    const id = req.params.id;
    const mode = req.baseUrl.startsWith('/app') ? 'app' : 'delegated';
    if (mode === 'delegated') {
      if (!ensureSession(req)) return res.status(401).json({ error: 'Sign in' });
      await graph.callGraph(`/me/messages/${id}`, 'PATCH', req.session.accessToken, { isRead: true });
      return res.json({ ok: true });
    } else {
      const user = req.query.user;
      if (!user) return res.status(400).json({ error: 'Provide ?user=' });
      const token = await getAppToken();
      await graph.callGraph(`/users/${encodeURIComponent(user)}/messages/${id}`, 'PATCH', token, { isRead: true });
      return res.json({ ok: true });
    }
  } catch (err) { res.status(err.status || 500).json({ error: err.message }); }
};

exports.deleteMsg = async (req, res) => {
  try {
    const id = req.params.id;
    const mode = req.baseUrl.startsWith('/app') ? 'app' : 'delegated';
    if (mode === 'delegated') {
      if (!ensureSession(req)) return res.status(401).json({ error: 'Sign in' });
      await graph.callGraph(`/me/messages/${id}`, 'DELETE', req.session.accessToken);
      return res.json({ ok: true });
    } else {
      const user = req.query.user;
      if (!user) return res.status(400).json({ error: 'Provide ?user=' });
      const token = await getAppToken();
      await graph.callGraph(`/users/${encodeURIComponent(user)}/messages/${id}`, 'DELETE', token);
      return res.json({ ok: true });
    }
  } catch (err) { res.status(err.status || 500).json({ error: err.message }); }
};

exports.send = async (req, res) => {
  try {
    const { to, subject, body } = req.body;
    if (!to || !subject || !body) return res.status(400).json({ error: 'to,subject,body required' });
    const mail = { message: { subject, body: { contentType: 'Text', content: body }, toRecipients: [{ emailAddress: { address: to } }] }, saveToSentItems: true };
    const mode = req.baseUrl.startsWith('/app') ? 'app' : 'delegated';
    if (mode === 'delegated') {
      if (!ensureSession(req)) return res.status(401).json({ error: 'Sign in' });
      await graph.callGraph('/me/sendMail', 'POST', req.session.accessToken, mail);
      return res.json({ ok: true });
    } else {
      const user = req.query.user;
      if (!user) return res.status(400).json({ error: 'Provide ?user=' });
      const token = await getAppToken();
      await graph.callGraph(`/users/${encodeURIComponent(user)}/sendMail`, 'POST', token, mail);
      return res.json({ ok: true });
    }
  } catch (err) { res.status(err.status || 500).json({ error: err.message }); }
};
