import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Услуги',
  description: 'Перечень услуг: дизайн, разработка, SEO и поддержка.'
};

const services = [
  {
    title: 'Дизайн сайтов',
    items: ['Прототипирование', 'UI/UX дизайн', 'Дизайн-система', 'Адаптив под мобильные']
  },
  {
    title: 'Разработка сайтов',
    items: ['Next.js (SSR)', 'Интеграция Nest.js API', 'Формы и CRM', 'Оптимизация скорости']
  },
  {
    title: 'Продвижение и SEO',
    items: ['Семантика и структура', 'Метатеги и OpenGraph', 'Schema.org', 'Sitemap/robots, CWV']
  }
];

export default function ServicesPage() {
  return (
    <div className="container-x pt-10 space-y-8">
      <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 md:p-12 backdrop-blur-xl">
        <h1 className="h1">Услуги</h1>
        <p className="mt-4 muted max-w-2xl">
          Набор услуг можно комбинировать: от дизайна до разработки под ключ и дальнейшего продвижения.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.title} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl">
            <h2 className="text-xl font-extrabold">{s.title}</h2>
            <ul className="mt-4 space-y-2 text-sm muted">
              {s.items.map((i) => (
                <li key={i}>• {i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 md:p-10 backdrop-blur-xl">
        <h2 className="text-2xl font-extrabold">Как работаем</h2>
        <div className="mt-5 grid md:grid-cols-4 gap-4">
          {[
            ['1. Бриф', 'Цели, ЦА, конкуренты'],
            ['2. Прототип', 'Структура и сценарии'],
            ['3. Дизайн', 'Визуал как на макете'],
            ['4. Запуск', 'SEO, аналитика, форма']
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <div className="font-bold">{t}</div>
              <div className="mt-1 text-sm muted">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
