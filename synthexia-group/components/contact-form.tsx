'use client';
import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMessage('');
    const form = new FormData(e.currentTarget);
    const payload = { name: String(form.get('name') || ''), email: String(form.get('email') || ''), company: String(form.get('company') || ''), division: String(form.get('division') || ''), message: String(form.get('message') || '') };
    const supabase = createClient();
    if (!supabase) { setMessage('The inquiry form is designed, but it is not connected yet. Add your Supabase environment keys to activate submissions.'); setBusy(false); return; }
    const { error } = await supabase.from('inquiries').insert(payload);
    setMessage(error ? 'We could not submit your inquiry. Please try again later.' : 'Thank you. Your inquiry has been received.');
    if (!error) e.currentTarget.reset();
    setBusy(false);
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row"><label>Your name<input name="name" required placeholder="Full name" maxLength={100}/></label><label>Work email<input name="email" type="email" required placeholder="name@company.com" maxLength={254}/></label></div>
    <div className="form-row"><label>Company<input name="company" placeholder="Company name" maxLength={150}/></label><label>Area of interest<select name="division" defaultValue=""><option value="" disabled>Select a division</option><option>Technology & IT Solutions</option><option>Software & Web Development</option><option>Artificial Intelligence & Automation</option><option>Digital Marketing & Branding</option><option>Cybersecurity</option><option>Cloud Computing</option><option>Business Consulting</option><option>Research & Innovation</option><option>E-commerce & Digital Platforms</option><option>General inquiry</option></select></label></div>
    <label>How can we help?<textarea name="message" required rows={4} placeholder="Tell us a little about your goals..." maxLength={5000}/></label>
    <button className="button button-primary" disabled={busy}>{busy ? 'Sending...' : 'Send inquiry'} <ArrowUpRight size={16}/></button>
    {message && <p className="form-message" role="status"><CheckCircle2 size={16}/>{message}</p>}
    <p className="form-legal">By submitting, you agree that Synthexia Group may use these details to respond to your inquiry.</p>
  </form>;
}
