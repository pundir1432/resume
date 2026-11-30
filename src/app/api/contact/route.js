import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import { PROFILE } from '@/data/portfolio';

const dbPath = path.join(process.cwd(), 'db.json');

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

async function readDb() {
  try {
    const raw = await fs.readFile(dbPath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.data) ? parsed : { data: [] };
  } catch {
    return { data: [] };
  }
}

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.data);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = body?.data ?? body;

    const honeypot =
      typeof payload?.company_website === 'string'
        ? payload.company_website.trim()
        : '';
    if (honeypot) {
      return NextResponse.json(
        { success: false, error: 'Submission rejected.' },
        { status: 400 }
      );
    }

    const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
    const email =
      typeof payload?.email === 'string' ? payload.email.trim() : '';
    const message =
      typeof payload?.message === 'string' ? payload.message.trim() : '';
    const phone =
      typeof payload?.phone === 'string' ? payload.phone.trim() : '';
    const subject =
      typeof payload?.subject === 'string' ? payload.subject.trim() : '';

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

    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (!resendKey) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Email service is not configured yet. Please add RESEND_API_KEY in .env.local.',
        },
        { status: 503 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      'Portfolio Contact <onboarding@resend.dev>';

    const textLines = [
      'New Portfolio Contact',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      ...(phone ? [`Phone: ${phone}`] : []),
      ...(subject ? [`Subject: ${subject}`] : []),
      '',
      'Message:',
      message,
    ];

    const htmlBody = `
      <div style="font-family:Inter,Arial,sans-serif;background:#090b0a;color:#f4f7f4;padding:24px;border-radius:12px;border:1px solid #27272a;">
        <h2 style="margin:0 0 16px;color:#a3e635;">New Portfolio Contact</h2>
        <p style="margin:6px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:6px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${phone ? `<p style="margin:6px 0;"><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
        ${subject ? `<p style="margin:6px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ''}
        <p style="margin:14px 0 6px;"><strong>Message:</strong></p>
        <div style="white-space:pre-wrap;background:#111413;padding:14px;border-radius:8px;border:1px solid #27272a;color:#e4e4e7;">${escapeHtml(message)}</div>
      </div>
    `;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: subject
          ? `New Portfolio Contact: ${subject}`
          : `New Portfolio Contact from ${name}`,
        text: textLines.join('\n'),
        html: htmlBody,
      }),
    });

    if (!resendRes.ok) {
      const errJson = await resendRes.json().catch(() => ({}));
      return NextResponse.json(
        {
          success: false,
          error:
            errJson?.message ||
            'Failed to send email notification. Please try again.',
        },
        { status: 502 }
      );
    }

    const emailResult = await resendRes.json().catch(() => ({}));

    const entry = {
      id: Math.random().toString(36).slice(2, 8),
      data: { name, email, message, ...(phone ? { phone } : {}), ...(subject ? { subject } : {}) },
      emailId: emailResult?.id || null,
      createdAt: new Date().toISOString(),
    };

    const db = await readDb();
    db.data.push(entry);

    try {
      await fs.writeFile(dbPath, JSON.stringify(db, null, 2), 'utf-8');
    } catch (writeErr) {
      console.warn('Could not persist to db.json:', writeErr);
    }

    return NextResponse.json({ success: true, entry }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
