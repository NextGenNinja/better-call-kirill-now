import type { Metadata } from 'next';
import { apiGet } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Обо мне',
  description: 'Информация о специалисте: опыт, подход, технологии.'
};

type SiteContent = {
  aboutTitle: string;
  aboutText: string;
};

export default async function AboutPage() {
  const content = await apiGet<SiteContent | null>('/public/content').catch(() => null);

  return (
    <div className="container-x pt-10">
      <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 md:p-12 backdrop-blur-xl">
        <h1 className="h1">{content?.aboutTitle || 'Обо мне'}</h1>
        <div className="mt-6 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <p className="muted leading-relaxed whitespace-pre-line">
              {content?.aboutText ||
                'Я создаю сайты под ключ: аналитика, прототип, дизайн, разработка и SEO.\n\nМоя цель — не «просто красивый сайт», а инструмент, который быстро загружается, хорошо ранжируется, прогревает аудиторию и приносит заявки.'}
            </p>

            <div className="mt-8 grid md:grid-cols-2 gap-4">
              {[
                ['Технологии', 'Next.js, Nest.js, React, Redux, и т.д.'],
                ['SEO', 'sitemap, robots, schema.org, CWV'],
                ['Интеграции', 'CRM, почта, аналитика, формы'],
                ['Поддержка', 'обновления, контент, развитие']
              ].map(([t, d]) => (
                <div key={t} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                  <div className="font-bold">{t}</div>
                  <div className="mt-1 text-sm muted">{d}</div>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl bg-white/5 border border-white/10 p-6">
            <div className="font-extrabold text-xl">Коротко</div>
            <ul className="mt-3 space-y-2 text-sm muted">
              <li>• 2+ лет опыта</li>
              <li>• 20+ проектов</li>
              <li>• Фокус на скорости и SEO</li>
              <li>• Понятный процесс и сроки</li>
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
}
