'use client';

import { useEffect, useMemo, useState } from 'react';
import { API_URL } from '@/lib/api';

type Project = {
  id: string;
  title: string;
  description: string;
  url: string;
  coverImage?: string | null;
  tags: string;
};

type SiteContent = {
  heroTitle: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutText: string;
  servicesTitle: string;
  portfolioTitle: string;
  contactsTitle: string;
};

function useToken() {
  const [token, setToken] = useState<string | null>(null);
  useEffect(() => {
    setToken(localStorage.getItem('admin_token'));
  }, []);
  return { token, setToken };
}

async function api<T>(path: string, token: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...(init?.headers || {})
    }
  });
  if (!res.ok) throw new Error(await res.text());
  return (await res.json()) as T;
}

export default function AdminClient() {
  const { token, setToken } = useToken();
  const [tab, setTab] = useState<'projects' | 'content'>('projects');

  return (
    <div className="container-x pt-10 space-y-8">
      <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 md:p-12 backdrop-blur-xl">
        <h1 className="h1">Админ‑панель</h1>
        <p className="mt-3 muted">Скрытый раздел для управления проектами и контентом.</p>
        <p className="mt-2 text-xs muted">Подсказка: доступ открывается через /admin?key=YOUR_KEY (см. ADMIN_KEY).</p>
      </div>

      {!token ? (
        <Login onToken={(t) => setToken(t)} />
      ) : (
        <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button className={`btn ${tab === 'projects' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab('projects')}>
                Проекты
              </button>
              <button className={`btn ${tab === 'content' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab('content')}>
                Контент
              </button>
            </div>
            <button
              className="btn btn-outline"
              onClick={() => {
                localStorage.removeItem('admin_token');
                setToken(null);
              }}
            >
              Выйти
            </button>
          </div>

          <div className="mt-6">{tab === 'projects' ? <Projects token={token} /> : <Content token={token} />}</div>
        </div>
      )}
    </div>
  );
}

function Login({ onToken }: { onToken: (t: string) => void }) {
  const [email, setEmail] = useState('admin@local');
  const [password, setPassword] = useState('admin12345');
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) throw new Error(await res.text());
      const data = (await res.json()) as { accessToken: string };
      localStorage.setItem('admin_token', data.accessToken);
      onToken(data.accessToken);
    } catch (e: any) {
      setErr(e?.message || 'Ошибка входа');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl max-w-xl">
      <h2 className="text-2xl font-extrabold">Вход</h2>
      <form onSubmit={submit} className="mt-5 grid gap-3">
        <label className="grid gap-1">
          <span className="text-sm muted">Email</span>
          <input className="rounded-xl bg-white/5 border border-white/10 px-4 py-3" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="grid gap-1">
          <span className="text-sm muted">Пароль</span>
          <input type="password" className="rounded-xl bg-white/5 border border-white/10 px-4 py-3" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {err && <p className="text-sm text-red-300">{err}</p>}
        <button className="btn btn-primary" disabled={loading}>
          {loading ? '...' : 'Войти'}
        </button>
        <p className="text-xs muted">
          Логин/пароль задаются в <code>apps/api/.env</code>
        </p>
      </form>
    </div>
  );
}

function Projects({ token }: { token: string }) {
  const [items, setItems] = useState<Project[]>([]);
  const [err, setErr] = useState<string | null>(null);

  async function load() {
    setErr(null);
    try {
      const data = await api<Project[]>('/admin/projects', token);
      setItems(data);
    } catch (e: any) {
      setErr(e?.message || 'Ошибка');
    }
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const empty: Project = useMemo(() => ({ id: '', title: '', description: '', url: '', coverImage: '', tags: '' }), []);
  const [form, setForm] = useState<Project>(empty);

  async function save() {
    setErr(null);
    try {
      if (!form.title || !form.description || !form.url) throw new Error('Заполните обязательные поля');

      if (!form.id) {
        await api('/admin/projects', token, { method: 'POST', body: JSON.stringify(form) });
      } else {
        await api(`/admin/projects/${form.id}`, token, { method: 'PUT', body: JSON.stringify(form) });
      }
      setForm(empty);
      await load();
    } catch (e: any) {
      setErr(e?.message || 'Ошибка');
    }
  }

  async function remove(id: string) {
    if (!confirm('Удалить проект?')) return;
    setErr(null);
    try {
      await api(`/admin/projects/${id}`, token, { method: 'DELETE' });
      await load();
    } catch (e: any) {
      setErr(e?.message || 'Ошибка');
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="rounded-[24px] bg-white/5 border border-white/10 p-6">
        <h3 className="text-xl font-extrabold">Список проектов</h3>
        {err && <p className="mt-3 text-sm text-red-300">{err}</p>}
        <div className="mt-4 grid gap-3">
          {items.map((p) => (
            <div key={p.id} className="rounded-2xl bg-black/20 border border-white/10 p-4">
              <div className="font-bold">{p.title}</div>
              <div className="text-xs muted mt-1">{p.url}</div>
              <div className="mt-3 flex gap-2">
                <button className="btn btn-outline px-4 py-2" onClick={() => setForm(p)}>
                  Редактировать
                </button>
                <button className="btn btn-outline px-4 py-2" onClick={() => remove(p.id)}>
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[24px] bg-white/5 border border-white/10 p-6">
        <h3 className="text-xl font-extrabold">{form.id ? 'Редактирование' : 'Новый проект'}</h3>
        <div className="mt-4 grid gap-3">
          {([
            ['title', 'Название'],
            ['url', 'Ссылка'],
            ['coverImage', 'Обложка (URL или /demo/...)'],
            ['tags', 'Теги (через запятую)']
          ] as const).map(([k, label]) => (
            <label key={k} className="grid gap-1">
              <span className="text-sm muted">{label}</span>
              <input
                className="rounded-xl bg-white/5 border border-white/10 px-4 py-3"
                value={(form as any)[k] || ''}
                onChange={(e) => setForm((v) => ({ ...v, [k]: e.target.value }))}
              />
            </label>
          ))}
          <label className="grid gap-1">
            <span className="text-sm muted">Описание</span>
            <textarea
              className="min-h-[140px] rounded-xl bg-white/5 border border-white/10 px-4 py-3"
              value={form.description}
              onChange={(e) => setForm((v) => ({ ...v, description: e.target.value }))}
            />
          </label>

          <button className="btn btn-primary" onClick={() => void save()}>
            Сохранить
          </button>
          {form.id && (
            <button className="btn btn-outline" onClick={() => setForm(empty)}>
              Отменить
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Content({ token }: { token: string }) {
  const [data, setData] = useState<SiteContent | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    setErr(null);
    try {
      const d = await api<SiteContent>('/admin/content', token);
      setData(d);
    } catch (e: any) {
      setErr(e?.message || 'Ошибка');
    }
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function save() {
    if (!data) return;
    setErr(null);
    setLoading(true);
    try {
      await api('/admin/content', token, { method: 'PUT', body: JSON.stringify(data) });
      await load();
      alert('Сохранено');
    } catch (e: any) {
      setErr(e?.message || 'Ошибка');
    } finally {
      setLoading(false);
    }
  }

  if (!data) {
    return (
      <div className="rounded-[24px] bg-white/5 border border-white/10 p-6">
        <div className="muted">Загрузка...</div>
        {err && <div className="text-sm text-red-300 mt-2">{err}</div>}
      </div>
    );
  }

  return (
    <div className="rounded-[24px] bg-white/5 border border-white/10 p-6">
      <h3 className="text-xl font-extrabold">Контент страниц</h3>
      {err && <p className="mt-3 text-sm text-red-300">{err}</p>}

      <div className="mt-4 grid md:grid-cols-2 gap-3">
        {([
          ['heroTitle', 'Hero заголовок'],
          ['heroSubtitle', 'Hero подзаголовок'],
          ['aboutTitle', 'Обо мне — заголовок'],
          ['servicesTitle', 'Услуги — заголовок'],
          ['portfolioTitle', 'Портфолио — заголовок'],
          ['contactsTitle', 'Контакты — заголовок']
        ] as const).map(([k, label]) => (
          <label key={k} className="grid gap-1">
            <span className="text-sm muted">{label}</span>
            <input
              className="rounded-xl bg-white/5 border border-white/10 px-4 py-3"
              value={(data as any)[k] || ''}
              onChange={(e) => setData((v) => ({ ...(v as any), [k]: e.target.value }))}
            />
          </label>
        ))}
      </div>

      <label className="grid gap-1 mt-3">
        <span className="text-sm muted">Обо мне — текст</span>
        <textarea
          className="min-h-[160px] rounded-xl bg-white/5 border border-white/10 px-4 py-3"
          value={data.aboutText}
          onChange={(e) => setData((v) => ({ ...(v as any), aboutText: e.target.value }))}
        />
      </label>

      <button className="btn btn-primary mt-4" onClick={() => void save()} disabled={loading}>
        {loading ? '...' : 'Сохранить'}
      </button>
    </div>
  );
}
