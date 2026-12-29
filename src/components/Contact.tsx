'use client'

import { useState } from 'react'
import { profile } from '@/data/content'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'a5807af3-5355-42b7-896f-11bba91b6d42',
          ...data,
          to: profile.email,
          subject: `New Portfolio Contact from ${data.name}`,
        }),
      })
      const result = await res.json()
      if (!result.success) throw new Error(result.message)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact" data-orbit>
      <div className="contact-inner">
        <h2>Tell me what you’re building</h2>
        <form onSubmit={submit}>
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="full">
            Message
            <textarea name="message" rows={4} required />
          </label>
          <button className="btn btn-main" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className="form-status" role="status">
            {status === 'sent' && 'Message sent. I’ll reply by email.'}
            {status === 'error' && (
              <>Your message didn’t send. Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.</>
            )}
          </p>
        </form>
      </div>
      <footer>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
        <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noopener">GitHub</a>
      </footer>
    </section>
  )
}
