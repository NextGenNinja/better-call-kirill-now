import Image from 'next/image';
import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { apiGet } from '@/lib/api';

type SiteContent = {
  heroTitle: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutText: string;
  servicesTitle: string;
  portfolioTitle: string;
  contactsTitle: string;
};

type Project = {
  id: string;
  title: string;
  description: string;
  url: string;
  coverImage?: string | null;
  tags: string;
};

function Icon({ name }: { name: 'monitor' | 'pencil' | 'seo' }) {
  if (name === 'monitor') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 5.5C4 4.67157 4.67157 4 5.5 4H18.5C19.3284 4 20 4.67157 20 5.5V14.5C20 15.3284 19.3284 16 18.5 16H5.5C4.67157 16 4 15.3284 4 14.5V5.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path d="M9 20H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 16V20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'pencil') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12.5 6.5L17.5 11.5M4 20L8.4 19.2C8.8 19.13 9.17 18.94 9.45 18.66L19 9.12C19.78 8.34 19.78 7.08 19 6.3L17.7 5C16.92 4.22 15.66 4.22 14.88 5L5.34 14.55C5.06 14.83 4.87 15.2 4.8 15.6L4 20Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 18V6M4 18H20M8 15V11M12 18V8M16 13V10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M20 6L14 12L11 9L8 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default async function HomePage() {
  const content = await apiGet<SiteContent | null>('/public/content').catch(() => null);
  const projects = await apiGet<Project[]>('/public/projects').catch(() => [] as Project[]);

  const heroLines = (content?.heroTitle || 'Создаю современные\nи стильные сайты').split('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Кирилл Тухватуллин',
    jobTitle: 'Веб‑разработчик / веб‑дизайнер',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    knowsAbout: ['Next.js', 'React', 'TypeScript', 'SEO', 'UI/UX', 'Landing Page'],
    sameAs: []
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO (match screenshot, full width section) */}
      <section className="w-full pt-10 md:pt-14 pb-12 md:pb-16">
        <div className="container-x">
          <div className="glass rounded-3xl overflow-hidden">
            <div
              className="grid lg:grid-cols-2 gap-8 p-8 md:p-12"
              style={{
                background:
                  'radial-gradient(900px 520px at 70% 20%, rgba(168,85,247,0.28), transparent 60%), radial-gradient(850px 520px at 55% 45%, rgba(59,130,246,0.22), transparent 58%), radial-gradient(820px 520px at 88% 55%, rgba(236,72,153,0.18), transparent 58%), linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.00))'
              }}
            >
              <div>
                <h1 className="h1">
                  <span className="block">{heroLines[0] || 'Создаю современные'}</span>
                  <span className="block">
                    <span className="gradient-text">{heroLines[1] || 'и стильные сайты'}</span>
                  </span>
                </h1>
                <p className="mt-5 muted max-w-xl">
                  {content?.heroSubtitle || 'Воплощаю ваши идеи в уникальный и функциональный веб‑дизайн.'}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/services" className="btn btn-pink px-7">
                    Мои услуги
                  </Link>
                  <Link href="/contacts" className="btn btn-ghost px-7">
                    Написать мне
                  </Link>
                </div>
              </div>

              <div className="hero-visual">
                <div className="hero-blob" aria-hidden="true" />
                <div className="hero-portrait">
                  <Image
                    src="/portmy.png"
                    alt="Фото разработчика"
                    fill
                    priority
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 520px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x">
        <div className="divider" />
      </div>

      {/* ABOUT */}
      <section className="section">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="card-soft p-8 md:p-10">
              <h2 className="section-title">{content?.aboutTitle || 'Обо мне'}</h2>
              <p className="mt-4 text-white/70 leading-relaxed max-w-2xl">
                {content?.aboutText ||
                  'Привет! Меня зовут Кирилл. Я профессиональный веб‑дизайнер с опытом более 2 лет. Занимаюсь разработкой креативных и удобных сайтов для вашего бизнеса.'}
              </p>

              <div className="mt-7 flex items-center gap-6 text-sm text-white/75">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10">★</span>
                  <div>
                    <div className="font-extrabold">2+ года</div>
                    <div className="text-white/60">опыта</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10">✓</span>
                  <div>
                    <div className="font-extrabold">20+</div>
                    <div className="text-white/60">проектов</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="card-soft overflow-hidden">
                <div className="relative h-[285px]">
                  <Image src="/portwork.png" alt="Процесс" fill className="object-cover" />
                  <div className="absolute inset-0" aria-hidden="true" style={{ background: 'linear-gradient(90deg, rgba(11,16,32,0.35) 0%, rgba(11,16,32,0.05) 55%, rgba(11,16,32,0.35) 100%)' }} />
                </div>
              </div>

                <div className="absolute -right-10 -bottom-10 h-56 w-56 rounded-full blur-3xl opacity-70" aria-hidden="true"
                  style={{ background: 'radial-gradient(circle at 40% 40%, rgba(236,72,153,0.55), transparent 60%), radial-gradient(circle at 70% 60%, rgba(59,130,246,0.45), transparent 60%)' }}
                />
            </div>
          </div>
        </div>
      </section>

      <div className="container-x">
        <div className="divider" />
      </div>

      {/* SERVICES */}
      <section className="section">
        <div className="container-x">
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {(
              [
                { title: 'Дизайн сайтов', desc: 'Создание уникальных и удобных сайтов', icon: 'monitor' as const, btn: 'btn-pink' },
                { title: 'Разработка логотипов', desc: 'Создание стильных и запоминающихся', icon: 'pencil' as const, btn: 'btn-blue' },
                { title: 'Продвижение и SEO', desc: 'Оптимизация и продвижение сайтов', icon: 'seo' as const, btn: 'btn-purple' }
              ]
            ).map((s) => (
              <div key={s.title} className="card-soft p-7 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="text-white/85"> <Icon name={s.icon} /> </div>
                  <div>
                    <h3 className="text-xl font-extrabold">{s.title}</h3>
                    <p className="mt-2 text-white/70">{s.desc}</p>
                  </div>
                </div>
                <Link href="/services" className={`mt-6 w-full btn ${s.btn}`}>
                  Подробнее
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/contacts" className="btn btn-outline">
              Обсудить задачу →
            </Link>
          </div>
        </div>
      </section>

      <div className="container-x">
        <div className="divider" />
      </div>


      <div className="container-x">
        <div className="divider" />
      </div>

      {/* CONTACTS */}
      <section className="section">
        <div className="container-x">
          <div className="rounded-[28px] surface overflow-hidden relative">
            <div
              className="absolute -left-32 -bottom-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-70"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(circle at 40% 40%, rgba(236,72,153,0.55), transparent 60%), radial-gradient(circle at 70% 60%, rgba(59,130,246,0.45), transparent 60%)'
              }}
            />

            <div className="relative grid lg:grid-cols-2 gap-8 p-8 md:p-12">
              <div>
                <h2 className="section-title">Свяжитесь со мной</h2>
                <p className="mt-3 text-white/70">Коротко опишите задачу — отвечу с планом, сроками и стоимостью.</p>
                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-white/80">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10">✉</span>
                    <span>
                      <span className="muted">Email:</span> indahaaaaas@gmail.com
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10">☎</span>
                    <span>
                      <span className="muted">Телефон:</span> +7 (958) 537‑31-24
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-[22px] bg-black/20 border border-white/10 p-5">
                <ContactForm mode="page" page="/" />
                <div className="mt-3 text-xs text-white/55">
                  Нажимая «Отправить», вы соглашаетесь на обработку данных для ответа на заявку.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
