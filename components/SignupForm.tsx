'use client';

import { useState } from 'react';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Educator');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role })
      });
      if (res.ok) setStatus('success');
      else setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, marginTop: 16 }}>
      <div style={{ display: 'grid', gap: 10, gridTemplateColumns: '1.2fr .8fr auto' }}>
        <input
          type="email"
          placeholder="you@school.org"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="card"
          style={{ padding: '12px 14px', borderRadius: 999, border: '1px solid rgba(255,255,255,.12)', background: 'rgba(255,255,255,.04)', color: 'var(--color-text)' }}
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          aria-label="Role"
          className="card"
          style={{ padding: '12px 14px', borderRadius: 999, border: '1px solid rgba(255,255,255,.12)', background: 'rgba(255,255,255,.04)', color: 'var(--color-text)' }}
        >
          <option>Educator</option>
          <option>Administrator</option>
          <option>Parent</option>
          <option>Learner</option>
        </select>
        <button className="btn btn-primary" disabled={status==='loading'}>
          {status === 'loading' ? 'Submitting?' : 'Request access'}
        </button>
      </div>
      {status === 'success' && (
        <div role="status" className="badge" style={{ background: 'rgba(106,255,200,.15)', borderColor: 'rgba(106,255,200,.35)', color: '#b4ffda' }}>
          Thanks! Well be in touch shortly.
        </div>
      )}
      {status === 'error' && (
        <div role="alert" className="badge" style={{ background: 'rgba(255,106,106,.15)', borderColor: 'rgba(255,106,106,.35)', color: '#ffb4b4' }}>
          Something went wrong. Please check your email and try again.
        </div>
      )}
    </form>
  );
}
