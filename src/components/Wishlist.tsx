import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Reveal } from './ui';
import { useLang } from '../lang';

const COPY = {
  en: { invalid: 'Please enter a valid email address.', ok: "You're on the list. We'll write when something worth knowing ships.", err: 'Something went wrong. Please try again.', heading: 'Hear about new features first.', sub: 'Occasional email when a feature lands. No newsletter, no partners, unsubscribe in one click.', label: 'Email address', placeholder: 'you@club.com', loading: 'Signing up', cta: 'Notify me' },
  es: { invalid: 'Escribe una dirección de correo válida.', ok: 'Ya estás en la lista. Te escribiremos cuando salga algo que merezca la pena.', err: 'Algo ha ido mal. Inténtalo de nuevo.', heading: 'Entérate de las novedades el primero.', sub: 'Un correo de vez en cuando, cuando llega una función nueva. Sin boletín, sin socios, y te das de baja con un clic.', label: 'Correo electrónico', placeholder: 'tu@club.com', loading: 'Enviando', cta: 'Avísame' },
};

const Wishlist = () => {
  const c = COPY[useLang()];
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setMessage(c.invalid);
      return;
    }

    setStatus('loading');
    try {
      // Use email as document ID to prevent duplicates
      await setDoc(doc(db, 'wishlist', email), {
        email: email,
        timestamp: new Date(),
        source: 'landing_page'
      });

      setStatus('success');
      setMessage(c.ok);
      setEmail('');
    } catch (error) {
      setStatus('error');
      setMessage(c.err);
      console.error('Error adding email to wishlist:', error);
    }
  };

  return (
    <section id="wishlist" className="border-y border-white/[0.07] bg-ink-800/40 py-20 lg:py-24">
      <div className="mx-auto grid max-w-page items-start gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal>
          <h2 className="max-w-[18ch] font-heading text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl">
            {c.heading}
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-fg-muted">
            {c.sub}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {status === 'success' ? (
            <div
              role="status"
              className="flex items-start gap-3 rounded-card border border-brand/40 bg-brand/10 p-6"
            >
              <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-brand" />
              <p className="text-sm leading-relaxed text-fg">{message}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
              <label htmlFor="wishlist-email" className="text-sm font-medium text-fg">
                {c.label}
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="wishlist-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === 'loading'}
                  aria-invalid={status === 'error'}
                  aria-describedby={status === 'error' ? 'wishlist-error' : undefined}
                  className={`w-full rounded-full border bg-ink-900 px-5 py-3.5 text-base text-fg placeholder:text-fg-faint
                    focus:outline-none focus:ring-2 focus:ring-brand disabled:opacity-60
                    ${status === 'error' ? 'border-brand' : 'border-white/15'}`}
                  placeholder={c.placeholder}
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="shrink-0 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-white transition-colors duration-200 hover:bg-brand-light active:translate-y-[1px] disabled:opacity-60"
                >
                  {status === 'loading' ? c.loading : c.cta}
                </button>
              </div>

              {status === 'error' && (
                <p id="wishlist-error" className="mt-1 flex items-center gap-2 text-sm text-brand-light">
                  <AlertCircle size={16} />
                  {message}
                </p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
};

export default Wishlist;
