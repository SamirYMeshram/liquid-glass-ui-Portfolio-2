import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { siteConfig } from '@/data/site';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, string>;
    const { name, email, projectType, workType, skillFocus, timeline, references, message } = body;

    if (!name || !email || !projectType || !message) {
      return NextResponse.json({ ok: false, message: 'Please fill the required fields.' }, { status: 400 });
    }

    const subject = `Project Inquiry • ${projectType} • ${name}`;
    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Opportunity / Project type: ${projectType}`,
      `Work type: ${workType || 'Not specified'}`,
      `Skill focus: ${skillFocus || 'Not specified'}`,
      `Work mode / Timeline: ${timeline || 'Not specified'}`,
      `Company / Links / References: ${references || 'Not specified'}`,
      '',
      'Message:',
      message
    ].join('\n');

    if (resend) {
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
        to: [siteConfig.email],
        replyTo: email,
        subject,
        text
      });
    } else {
      console.log('Contact request (email not configured):\n', text);
    }

    return NextResponse.json({
      ok: true,
      message: resend
        ? 'Your message has been sent successfully.'
        : 'Form submitted successfully. Configure RESEND_API_KEY to send real emails.'
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false, message: 'Unable to submit the form right now.' }, { status: 500 });
  }
}
