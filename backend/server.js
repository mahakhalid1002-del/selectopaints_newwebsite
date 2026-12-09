require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const port = Number(process.env.PORT) || 5000;
const host = process.env.HOST || '127.0.0.1';

const allowedOrigins = (
  process.env.CORS_ORIGINS ||
  'http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  next();
});

app.use(
  cors({
    origin: allowedOrigins,
  })
);
app.use(express.json({ limit: '20kb' }));

const WINDOW_MS = 15 * 60 * 1000;
const MAX_MESSAGES = 5;
const hits = new Map();

function rateLimit(req, res, next) {
  const ip = req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_MESSAGES) {
    return res.status(429).json({
      error: 'Too many messages. Please wait a while, or call us.',
    });
  }
  recent.push(now);
  hits.set(ip, recent);
  next();
}

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  connectionTimeout: 8000,
  greetingTimeout: 8000,
  socketTimeout: 8000,
});

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function oneLine(value, max) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max);
}

app.post('/api/contact', rateLimit, async (req, res) => {
  if (String(req.body?.website || '').trim()) {
    return res.json({ ok: true });
  }

  const name = oneLine(req.body?.name, 100);
  const email = oneLine(req.body?.email, 254);
  const subject = oneLine(req.body?.subject, 150);
  const message = String(req.body?.message || '').trim().slice(0, 5000);

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Please fill in all fields.' });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return res.status(500).json({ error: 'Email is not configured on the server.' });
  }

  try {
    await transporter.sendMail({
      from: `"Selecto Paints Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `Website message: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    res.json({ ok: true });
  } catch (error) {
    console.error('Contact email failed:', error.message);
    res.status(500).json({
      error: 'We could not send your message right now. Please call us or try again later.',
    });
  }
});

app.use((error, req, res, next) => {
  if (error?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'That message is too long.' });
  }
  next(error);
});

app.listen(port, host, () => {
  console.log(`Contact server listening on http://${host}:${port}`);
});
