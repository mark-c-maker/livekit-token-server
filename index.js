const express = require('express');
const { AccessToken } = require('livekit-server-sdk');
const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.LIVEKIT_API_KEY;
const API_SECRET = process.env.LIVEKIT_API_SECRET;
app.get('/token', async (req, res) => {
  const { room, identity, canPublish } = req.query;
  if (!room || !identity) return res.status(400).json({ error: 'missing' });
  const token = new AccessToken(API_KEY, API_SECRET, { identity, ttl: '6h' });
  token.addGrant({ roomJoin: true, room, canPublish: canPublish === 'true', canSubscribe: true });
  const jwt = await token.toJwt();
  res.json({ token: jwt });
});
app.get('/health', (_, res) => res.json({ ok: true }));
app.listen(PORT, () => console.log('running on ' + PORT));