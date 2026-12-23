import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import * as z from 'zod';
import { PRIMARY_CONTACT_EMAIL, SERVICES } from '@/lib/constants';
import { checkRateLimit, getClientIp } from '@/lib/tracking/rate-limit';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const contactSchema = z.object({
  firstName: z.string().trim().min(2).max(100),
  lastName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(10).max(40),
  company: z.string().trim().max(200).optional().default(''),
  serviceType: z.string().trim().min(1).max(100),
  message: z.string().trim().min(10).max(5000),
  /** Honeypot — real users never fill this hidden field. */
  website: z.string().optional().default(''),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getMailConfig() {
  const user = process.env.SMTP_USER?.trim() || PRIMARY_CONTACT_EMAIL;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;
  return {
    host: process.env.SMTP_HOST?.trim() || 'smtp.office365.com',
    port: Number(process.env.SMTP_PORT) || 587,
    user,
    pass,
    to: process.env.CONTACT_TO_EMAIL?.trim() || PRIMARY_CONTACT_EMAIL,
  };
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, 5, 10 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, message: 'Too many submissions. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: 'Please check the form fields and try again.' },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const config = getMailConfig();
  if (!config) {
    console.error('[contact] SMTP_USER / SMTP_PASS not configured');
    return NextResponse.json(
      { ok: false, message: 'Email is not configured on the server.' },
      { status: 500 }
    );
  }

  const serviceName =
    SERVICES.find((s) => s.id === data.serviceType)?.name ?? data.serviceType;
  const fullName = `${data.firstName} ${data.lastName}`;

  const rows: Array<[string, string]> = [
    ['Name', fullName],
    ['Email', data.email],
    ['Phone', data.phone],
    ['Company', data.company || '—'],
    ['Service', serviceName],
  ];

  const text = [
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Message:',
    data.message,
  ].join('\n');

  const html = `
    <h2 style="font-family:Arial,sans-serif">New website inquiry</h2>
    <table style="font-family:Arial,sans-serif;border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:4px 12px 4px 0;font-weight:bold">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`
        )
        .join('')}
    </table>
    <p style="font-family:Arial,sans-serif;font-weight:bold;margin-top:16px">Message</p>
    <p style="font-family:Arial,sans-serif;white-space:pre-wrap">${escapeHtml(data.message)}</p>
  `;

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    requireTLS: config.port !== 465,
    auth: { user: config.user, pass: config.pass },
  });

  try {
    await transporter.sendMail({
      from: `"Clarusto Website" <${config.user}>`,
      to: config.to,
      replyTo: `"${fullName.replace(/"/g, '')}" <${data.email}>`,
      subject: `Website inquiry: ${serviceName} — ${fullName}`,
      text,
      html,
    });
  } catch (error) {
    console.error('[contact] sendMail failed', error);
    return NextResponse.json(
      { ok: false, message: 'We could not send your inquiry. Please email us directly.' },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
