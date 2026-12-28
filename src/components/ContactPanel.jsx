// src/components/ContactPanel.jsx
import { useState } from 'react';
import { profile } from '../data/portfolio';
import './ContactPanel.css';

export default function ContactPanel() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success
  const [errors, setErrors] = useState({});

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const check = (field, value) => {
    const v = value.trim();
    if (field === 'name') return v ? '' : 'Enter your name so I know who to reply to.';
    if (field === 'email') {
      if (!v) return 'Enter your email so I can reply.';
      return /^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter a valid email like name@example.com.';
    }
    return v ? '' : 'Write a short message about what you need.';
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: check(field, value) }));
    if (status === 'success') setStatus('idle');
  };

  const handleBlur = (field) => () => {
    setErrors((er) => ({ ...er, [field]: check(field, form[field]) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    Object.keys(form).forEach((k) => {
      const msg = check(k, form[k]);
      if (msg) next[k] = msg;
    });
    setErrors(next);
    if (Object.keys(next).length > 0) {
      document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }
    setStatus('sending');
    // No backend wired yet — mailto fallback keeps this honest about what exists.
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setStatus('success'), 700);
  };

  const field = (id, label, input) => (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {input}
      {errors[id] && (
        <span className="field-error" id={`${id}-error`} role="alert">
          {errors[id]}
        </span>
      )}
    </div>
  );

  return (
    <div className="contact-panel">
      <div className="contact-direct">
        <div className="contact-row">
          <span className="contact-row-label">Direct</span>
          <span className="contact-email-wrap">
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button type="button" className="copy-btn" onClick={handleCopy} aria-label="Copy email address">
              {copied ? 'Copied' : 'Copy'}
            </button>
          </span>
        </div>
        <div className="contact-row">
          <span className="contact-row-label">Phone</span>
          <span className="contact-plain">{profile.phone}</span>
        </div>
        <div className="contact-row">
          <span className="contact-row-label">Professional</span>
          <a className="contact-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
        </div>
        <div className="contact-row">
          <span className="contact-row-label">Code</span>
          <a className="contact-link" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>

        <div className="elsewhere">
          <span className="contact-row-label">Elsewhere</span>
          <div className="elsewhere-grid">
            <a className="elsewhere-link" href={profile.twitter} target="_blank" rel="noopener noreferrer">X / Twitter</a>
            <a className="elsewhere-link" href={profile.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a className="elsewhere-link" href={profile.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className="elsewhere-link" href={profile.threads} target="_blank" rel="noopener noreferrer">Threads</a>
            <span className="elsewhere-link elsewhere-handle">Discord: {profile.discord}</span>
            <span className="elsewhere-link elsewhere-handle">WeChat: {profile.wechat}</span>
          </div>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {field('name', 'Name', (
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={handleChange('name')}
            onBlur={handleBlur('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
        ))}
        {field('email', 'Email', (
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange('email')}
            onBlur={handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
        ))}
        {field('message', 'Message', (
          <textarea
            id="message"
            rows="4"
            value={form.message}
            onChange={handleChange('message')}
            onBlur={handleBlur('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
        ))}
        <button
          type="submit"
          className={`btn btn-primary send-btn is-${status}`}
          disabled={status === 'sending'}
          aria-live="polite"
        >
          {status === 'sending' && <span className="send-spinner" aria-hidden="true" />}
          {status === 'idle' && 'Send message'}
          {status === 'sending' && 'Opening your email app…'}
          {status === 'success' && '✓ Email app opened'}
        </button>
      </form>
    </div>
  );
}