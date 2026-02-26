'use client';

import { useMemo, useState } from 'react';
import { apiPost } from '@/lib/api';

export function ContactForm({
  mode,
  page
}: {
  mode: 'page' | 'modal';
  page?: string;
}) {
  const requireConsent = mode === 'modal';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const canSend = useMemo(() => {
    if (!name.trim() || !email.trim() || message.trim().length < 5) return false;
    if (requireConsent && !consent) return false;
    return true;
  }, [name, email, message, consent, requireConsent]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setDone(null);
    setLoading(true);
    try {
      await apiPost('/public/contact', {
        name,
        email,
        phone: phone || undefined,
        message,
        consent: requireConsent ? consent : undefined,
        page
      });
      setDone('Заявка отправлена! Скоро свяжусь с вами.');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setConsent(false);
    } catch (e: any) {
      setErr(e?.message || 'Ошибка отправки');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <div className="grid md:grid-cols-2 gap-3">
        <label className="grid gap-1">
          <span className="text-sm muted">Ваше имя</span>
          <input
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-white/25"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Иван"
            required
          />
        </label>
        <label className="grid gap-1">
          <span className="text-sm muted">Email</span>
          <input
            type="email"
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-white/25"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ivan@mail.ru"
            required
          />
        </label>
      </div>

      <label className="grid gap-1">
        <span className="text-sm muted">Телефон (необязательно)</span>
        <input
          className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-white/25"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+7 ..."
        />
      </label>

      <label className="grid gap-1">
        <span className="text-sm muted">Сообщение</span>
        <textarea
          className="min-h-[120px] rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-white/25"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Опишите задачу: сайт, сроки, бюджет..."
          required
        />
      </label>

      {requireConsent && (
        <label className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1"
            required
          />
          <span className="text-sm muted">
            Я даю согласие на обработку персональных данных.
          </span>
        </label>
      )}

      {err && <p className="text-sm text-red-300">{err}</p>}
      {done && <p className="text-sm text-green-300">{done}</p>}

      <button disabled={!canSend || loading} className="btn btn-primary disabled:opacity-60">
        {loading ? 'Отправка...' : 'Отправить'}
      </button>
    </form>
  );
}
