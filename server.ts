import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import nodemailer from 'nodemailer';
import { COURSES, t } from './src/data/translations.ts';
import type { Language } from './src/types/i18n.ts';
import { buildEnrollmentEmails } from './src/utils/courses.ts';
import {
  isValidEmail,
  isValidPhone,
} from './src/utils/phoneCountries.ts';

const PORT = Number(process.env.PORT) || 3000;
const ADMIN_EMAIL = process.env.ENROLLMENT_TO || 'info@sourceit.com.ua';

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getSmtpTransporter() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

async function handleEnrollment(req: Request, res: Response) {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(clientIp)) {
    res.status(429).json({ ok: false, error: 'Too many requests' });
    return;
  }

  const body = req.body as Record<string, unknown> | undefined;
  if (!body || typeof body !== 'object') {
    res.status(400).json({ ok: false, error: 'Invalid payload' });
    return;
  }

  // Honeypot field
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.json({ ok: true, delivery: 'ignored' });
    return;
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phoneCountryCode =
    typeof body.phoneCountryCode === 'string' && body.phoneCountryCode.trim()
      ? body.phoneCountryCode.trim()
      : 'UA';
  const rawPhone =
    typeof body.rawPhone === 'string'
      ? body.rawPhone.trim()
      : typeof body.phone === 'string'
      ? body.phone.trim()
      : '';
  const courseId =
    typeof body.courseId === 'string' ? body.courseId.trim() : '';
  const comment =
    typeof body.comment === 'string' ? body.comment.trim() : '';
  const lang: Language = body.lang === 'ru' ? 'ru' : 'uk';

  if (name.length < 2 || name.length > 120) {
    res.status(400).json({ ok: false, error: 'Invalid name' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ ok: false, error: 'Invalid email' });
    return;
  }

  if (!isValidPhone(phoneCountryCode, rawPhone)) {
    res.status(400).json({ ok: false, error: 'Invalid phone' });
    return;
  }

  const course = COURSES.find((c) => c.id === courseId);
  if (!course) {
    res.status(400).json({ ok: false, error: 'Invalid courseId' });
    return;
  }

  const courseTitle = t(course.title, lang);
  const emails = buildEnrollmentEmails({
    name,
    email,
    phoneCountryCode,
    phone: rawPhone,
    courseTitle,
    comment,
    lang,
  });

  const transporter = getSmtpTransporter();
  if (!transporter) {
    res.json({
      ok: true,
      delivery: 'preview',
    });
    return;
  }

  const adminMailFrom =
    process.env.ADMIN_MAIL_FROM?.trim() || 'ai@sourceit.com.ua';
  const clientMailFrom =
    process.env.MAIL_FROM?.trim() || ADMIN_EMAIL;

  try {
    await Promise.all([
      transporter.sendMail({
        from: `SOURCE iT AI <${adminMailFrom}>`,
        to: ADMIN_EMAIL,
        replyTo: email,
        subject: emails.adminSubject,
        text: emails.adminBody,
      }),
      transporter.sendMail({
        from: `SOURCE iT AI <${clientMailFrom}>`,
        to: email,
        replyTo: ADMIN_EMAIL,
        subject: emails.clientSubject,
        text: emails.clientBody,
      }),
    ]);

    res.json({ ok: true, delivery: 'smtp' });
  } catch (err) {
    console.error('SMTP mail delivery failed:', err);
    res.status(500).json({ ok: false, error: 'Mail delivery failed' });
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post(['/api/enroll', '/api/enroll.php'], handleEnrollment);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
