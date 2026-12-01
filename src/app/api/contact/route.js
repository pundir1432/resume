import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOLDOWN_MS = 15_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;

const ipBuckets = new Map();

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(request) {
  const fwd = request.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'local';
}

function checkServerRateLimit(ip) {
  const now = Date.now();
  const prev = (ipBuckets.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  const last = prev[prev.length - 1];

  if (last && now - last < COOLDOWN_MS) {
    const waitSec = Math.ceil((COOLDOWN_MS - (now - last)) / 1000);
    return `Please wait ${waitSec}s before sending another message.`;
  }
  if (prev.length >= MAX_PER_WINDOW) {
    return 'Too many contact requests. Please try again in a few minutes.';
  }

  prev.push(now);
  ipBuckets.set(ip, prev);
  return null;
}

export async function GET() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed.' },
    { status: 405 }
  );
}

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = body?.data ?? body;

    if (!payload || typeof payload !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    const honeypot =
      typeof payload.company_website === 'string'
        ? payload.company_website.trim()
        : '';
    if (honeypot) {
      return NextResponse.json(
        { success: false, error: 'Submission rejected.' },
        { status: 400 }
      );
    }

    const name = typeof payload.name === 'string' ? payload.name.trim() : '';
    const email = typeof payload.email === 'string' ? payload.email.trim() : '';
    const message =
      typeof payload.message === 'string' ? payload.message.trim() : '';
    const phone = typeof payload.phone === 'string' ? payload.phone.trim() : '';
    const subject =
      typeof payload.subject === 'string' ? payload.subject.trim() : '';

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        {
          success: false,
          error: 'Name must be between 2 and 100 characters.',
        },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }
    if (message.length < 5 || message.length > 2000) {
      return NextResponse.json(
        {
          success: false,
          error: 'Message must be between 5 and 2000 characters.',
        },
        { status: 400 }
      );
    }
    if (phone.length > 40 || subject.length > 160) {
      return NextResponse.json(
        { success: false, error: 'Phone or subject exceeds allowed length.' },
        { status: 400 }
      );
    }

    const rateError = checkServerRateLimit(getClientIp(request));
    if (rateError) {
      return NextResponse.json(
        { success: false, error: rateError },
        { status: 429 }
      );
    }

    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');

    if (
      !gmailUser ||
      !gmailAppPassword ||
      gmailUser.toLowerCase() === 'yourgmail@gmail.com'
    ) {
      const msg =
        gmailUser?.toLowerCase() === 'yourgmail@gmail.com'
          ? 'GMAIL_USER in .env.local is still set to the placeholder "yourgmail@gmail.com". Replace it with your real Gmail address and restart the server.'
          : 'Gmail service is not configured yet. Please set GMAIL_USER and GMAIL_APP_PASSWORD in .env.local.';
      console.error('Contact API config error:', msg);
      return NextResponse.json(
        { success: false, error: msg },
        { status: 500 }
      );
    }

    const knownKeys = new Set([
      'name',
      'email',
      'phone',
      'subject',
      'message',
      'company_website',
    ]);
    const extraFields = Object.entries(payload)
      .filter(
        ([k, v]) =>
          !knownKeys.has(k) &&
          typeof v === 'string' &&
          v.trim().length > 0 &&
          v.trim().length <= 500
      )
      .map(([k, v]) => [k, v.trim()]);

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const textLines = [
      'New Portfolio Contact Form Submission',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      ...(phone ? [`Phone: ${phone}`] : []),
      ...(subject ? [`Subject: ${subject}`] : []),
      ...extraFields.map(([k, v]) => `${k}: ${v}`),
      '',
      'Message:',
      message,
    ];

    const htmlBody = `
      <div style="font-family:Inter,Arial,sans-serif;background:#090b0a;color:#f4f7f4;padding:24px;border-radius:12px;border:1px solid #27272a;">
        <h2 style="margin:0 0 16px;color:#a3e635;">New Portfolio Contact Form Submission</h2>
        <p style="margin:6px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:6px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${phone ? `<p style="margin:6px 0;"><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
        ${subject ? `<p style="margin:6px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ''}
        ${extraFields
          .map(
            ([k, v]) =>
              `<p style="margin:6px 0;"><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</p>`
          )
          .join('')}
        <p style="margin:14px 0 6px;"><strong>Message:</strong></p>
        <div style="white-space:pre-wrap;background:#111413;padding:14px;border-radius:8px;border:1px solid #27272a;color:#e4e4e7;">${escapeHtml(message)}</div>
      </div>
    `;

    try {
      await transporter.sendMail({
        from: `Portfolio Contact <${gmailUser}>`,
        to: gmailUser,
        replyTo: email,
        subject: subject
          ? `New Portfolio Contact Form Submission: ${subject}`
          : 'New Portfolio Contact Form Submission',
        text: textLines.join('\n'),
        html: htmlBody,
      });
    } catch (mailErr) {
      console.error('Gmail SMTP send failed:', mailErr);
      const isAuthErr =
        mailErr?.code === 'EAUTH' || mailErr?.responseCode === 535;
      return NextResponse.json(
        {
          success: false,
          error: isAuthErr
            ? 'Gmail authentication failed (535). Verify GMAIL_USER and GMAIL_APP_PASSWORD in .env.local match your Google App Password.'
            : 'Failed to send email via Gmail SMTP. Please try again later.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
