import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import nodemailer from 'nodemailer';

interface ContactPayload {
  name?: string;
  organization?: string;
  email?: string;
  phone?: string;
  serviceType?: string;
  message?: string;
  locale?: string;
  website?: string; // honeypot
}

// Simple in-memory rate limit per IP (max 5 requests per 10 minutes)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (record.count >= 5) return false;
  record.count += 1;
  return true;
}

function sanitize(input: unknown, maxLen = 500): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'local';

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes before submitting again.' },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot spam trap
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, referenceId: 'ACC-OK' }, { status: 200 });
    }

    const locale = body.locale === 'en' ? 'en' : 'ar';
    const name = sanitize(body.name, 120);
    const organization = sanitize(body.organization, 160);
    const email = sanitize(body.email, 160);
    const phone = sanitize(body.phone, 40);
    const serviceType = sanitize(body.serviceType, 80) || 'general-contracting';
    const message = sanitize(body.message, 3000);

    if (name.length < 2) {
      return NextResponse.json(
        { error: locale === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: locale === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (phone.length < 8) {
      return NextResponse.json(
        { error: locale === 'ar' ? 'يرجى إدخال رقم جوال صحيح.' : 'Please provide a valid phone number.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          error:
            locale === 'ar'
              ? 'يرجى كتابة تفاصيل الطلب (10 أحرف على الأقل).'
              : 'Please enter at least 10 characters describing your inquiry.',
        },
        { status: 400 }
      );
    }

    const now = new Date();
    const referenceId = `ACC-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

    const record = {
      referenceId,
      submittedAt: now.toISOString(),
      locale,
      name,
      organization,
      email,
      phone,
      serviceType,
      message,
    };

    // 1. Persist inquiry safely to server-side JSON log (data/inquiries.json)
    try {
      const dataDir = path.join(process.cwd(), 'data');
      const filePath = path.join(dataDir, 'inquiries.json');
      await fs.mkdir(dataDir, { recursive: true });
      let existing: unknown[] = [];
      try {
        const raw = await fs.readFile(filePath, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        existing = [];
      }
      existing.unshift(record);
      await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf-8');
    } catch (storageError) {
      console.error('[Contact API] Local persistence warning:', storageError);
    }

    // 2. Optional live SMTP email forwarding when credentials are provided in .env.local
    let emailForwarded = false;
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipient = process.env.CONTACT_RECIPIENT_EMAIL || 'Alwessam7@gmail.com';

    if (smtpHost && smtpUser && smtpPass && !smtpPass.includes('your-gmail-app-password')) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: Number(process.env.SMTP_PORT || 465),
          secure: process.env.SMTP_SECURE !== 'false',
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"Al Wessam Website" <${smtpUser}>`,
          to: recipient,
          replyTo: email,
          subject: `[${referenceId}] New Website Inquiry — ${name}`,
          text: [
            `Reference ID: ${referenceId}`,
            `Name: ${name}`,
            `Organization: ${organization || 'N/A'}`,
            `Phone: ${phone}`,
            `Email: ${email}`,
            `Service Category: ${serviceType}`,
            `Language: ${locale}`,
            `---`,
            message,
          ].join('\n'),
        });
        emailForwarded = true;
      } catch (mailErr) {
        console.error('[Contact API] SMTP send error:', mailErr);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        emailForwarded,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('[Contact API] Unexpected error:', err);
    return NextResponse.json(
      { error: 'Unable to process request right now.' },
      { status: 500 }
    );
  }
}
