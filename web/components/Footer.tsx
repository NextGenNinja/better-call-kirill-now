import Link from 'next/link';
import { contacts, nav } from '@/lib/site';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="container-x pb-10">
      <div className="glass rounded-2xl px-6 py-6 flex flex-col md:flex-row gap-8">
          <div>
          <div className="text-lg font-semibold">
              Кирилл Тухватуллин
          </div>
              <p className="mt-4 muted">Предоставляю качественные услуги по разработке сайтов, мобильных приложений</p>
          </div>

          <div>
              <div className="text-sm font-semibold text-white/80 px-12">Разделы</div>
              <ul className="mt-3 grid gap-2 text-sm px-12">
                  {nav.map((n) => (
                      <li key={n.href}>
                          <Link href={n.href} className="text-white/65 hover:text-gold-400">
                              {n.label}
                          </Link>
                      </li>
                  ))}
              </ul>
          </div>

    <div>
        <div className="text-sm font-semibold text-white/80 px-12">Связаться</div>
        <ul className="mt-3 px-12 grid gap-2 text-sm">
            <li>
                <a className="text-white/65 hover:text-gold-400" href={`tel:${contacts.phone.replace(/[^+\d]/g, '')}`}>
                    {contacts.phone}
                </a>
            </li>
            <li>
                <a className="text-white/65 hover:text-gold-400" href={contacts.gmail}>
                    indahaaaas@gmail.com
                </a>
            </li>
            <li className="flex flex-wrap gap-2 pt-1">
                <a className="text-white/65 hover:text-gold-400" href={contacts.telegram} target="_blank" rel="noopener noreferrer">
                    Telegram
                </a>
                <span className="text-white/30">•</span>
                <a className="text-white/65 hover:text-gold-400" href={contacts.whatsapp} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                </a>
                <span className="text-white/30">•</span>
                <a className="text-white/65 hover:text-gold-400" href={contacts.vk} target="_blank" rel="noopener noreferrer">
                    VK
                </a>
            </li>
        </ul>
    </div>
</div>

    <div className="mt-10 gold-divider" />

    <div className="mt-5 flex flex-col gap-2 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
        <p>© {year} Кирилл Тухватуллин. Все права защищены.</p>
        <p>Дисклеймер: информация на сайте не является публичной офертой и не заменяет консультацию.</p>
    </div>
</footer>
  );
}
