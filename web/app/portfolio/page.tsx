import type { Metadata } from 'next';
import Image from 'next/image';
import { apiGet } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Портфолио',
  description: 'Примеры разработанных сайтов и отзывы.'
};

type Project = {
  id: string;
  title: string;
  description: string;
  url: string;
  coverImage?: string | null;
  tags: string;
};

const reviews = [
  {
    name: 'Мария, маркетолог',
    text: 'Сайт загрузился очень быстро, конверсия формы выросла. Всё сделали в срок.'
  },
  {
    name: 'Дмитрий, предприниматель',
    text: 'Понравился дизайн и подход к SEO: сразу получили трафик из поиска.'
  },
  {
    name: 'Екатерина, руководитель',
    text: 'Понравилась админка — легко добавлять проекты и менять тексты.'
  }
];

export default async function PortfolioPage() {
  const projects = await apiGet<Project[]>('/public/projects').catch(() => [] as Project[]);

  return (
    <div className="container-x pt-10 space-y-8">
      <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 md:p-12 backdrop-blur-xl">
        <h1 className="h1">Портфолио</h1>
        <p className="mt-4 muted">Три демо‑проекта и отзывы о работе.</p>
      </div>

      <section className="grid md:grid-cols-3 gap-6">
        {projects.slice(0, 3).map((p) => (
          <a
            key={p.id}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-[28px] border border-white/10 bg-white/[0.03] overflow-hidden backdrop-blur-xl group"
          >
            <div className="relative h-44">
              <Image
                src={p.coverImage || '/demo/portfolio-1.jpg'}
                alt={p.title}
                fill
                className="object-cover transition group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>
            <div className="p-6">
              <div className="text-lg font-extrabold">{p.title}</div>
              <p className="mt-2 text-sm muted">{p.description}</p>
              <div className="mt-4 text-xs muted">{p.tags}</div>
            </div>
          </a>
        ))}
      </section>

      <section className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 md:p-10 backdrop-blur-xl">
        <h2 className="text-2xl font-extrabold">Отзывы</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <div className="font-bold">{r.name}</div>
              <p className="mt-3 text-sm muted">“{r.text}”</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
