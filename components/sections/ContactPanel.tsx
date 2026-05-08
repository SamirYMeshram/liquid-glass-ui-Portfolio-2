'use client';

import { FormEvent, useState } from 'react';
import { contactOptions, siteConfig } from '@/data/site';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';
import { SectionShell } from '@/components/ui/SectionShell';

export function ContactPanel() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');
    setMessage('Sending your message...');
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = (await response.json()) as { ok: boolean; message?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.message ?? 'Something went wrong.');
      }

      setStatus('success');
      setMessage('Message sent successfully. Samir will get back to you soon.');
      event.currentTarget.reset();
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Unable to send your message right now.');
    }
  }

  return (
    <SectionShell
      eyebrow="Contact"
      title="Open for meaningful work, projects, and collaboration"
      intro="Use the form to discuss a role, project, freelance work, or collaboration opportunity."
    >
      <div className="contact-grid">
        <LiquidGlass variant="card" className="contact-card" widthHint={360} heightHint={430} blur={10}>
          <h3>Contact details</h3>
          <ul className="contact-list">
            <li>
              <span>Email</span>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              <span>Phone</span>
              <a href={`tel:${siteConfig.phonePrimary}`}>{siteConfig.phonePrimary}</a>
            </li>
            <li>
              <span>Backup phone</span>
              <a href={`tel:${siteConfig.phoneSecondary}`}>{siteConfig.phoneSecondary}</a>
            </li>
            <li>
              <span>Location</span>
              <strong>{siteConfig.location}</strong>
            </li>
          </ul>
          <p className="contact-note">{siteConfig.availability}</p>
        </LiquidGlass>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__row">
            <label>
              <span>Your name</span>
              <input name="name" required placeholder="Your name" />
            </label>
            <label>
              <span>Email</span>
              <input type="email" name="email" required placeholder="you@example.com" />
            </label>
          </div>
          <div className="contact-form__row">
            <label>
              <span>Opportunity / Project type</span>
              <input name="projectType" required placeholder="e.g. Internship / Product build" />
            </label>
            <label>
              <span>Work type</span>
              <select name="workType" defaultValue="Open to discussion">
                {contactOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="contact-form__row">
            <label>
              <span>Skill focus</span>
              <input name="skillFocus" placeholder="Frontend / Backend / Python / Java / Full Stack" />
            </label>
            <label>
              <span>Work mode / Timeline</span>
              <input name="timeline" placeholder="Remote • 2 months / Immediate / Flexible" />
            </label>
          </div>
          <label>
            <span>Company, links, or references</span>
            <input name="references" placeholder="Company name, project link, job description, etc." />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" required rows={6} placeholder="Tell Samir about the role, project, or collaboration opportunity." />
          </label>
          <div className="contact-form__actions">
            <button type="submit" className="hero-button hero-button--primary" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending...' : 'Send inquiry'}
            </button>
            <p className={`form-status ${status}`}>{message}</p>
          </div>
        </form>
      </div>
    </SectionShell>
  );
}
