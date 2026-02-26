'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { Modal } from './Modal';
import { ContactForm } from './ContactForm';
import Image from 'next/image';

type ContactLink = { id: string; label: string; href: string; sort: number };

const nav = [
  { href: '/', label: 'Главная' },
  { href: '/about', label: 'Обо мне' },
  { href: '/services', label: 'Услуги' },
  // { href: '/portfolio', label: 'Портфолио' },
  { href: '/contacts', label: 'Контакты' }
];

export function Header({ contacts }: { contacts: ContactLink[] }) {
  const pathname = usePathname();
  const [openContacts, setOpenContacts] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const active = useMemo(() => new Set([pathname]), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/25 backdrop-blur-xl">
      <div className="container-x py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
            <Image
                src="/icon.png"
                alt="Логотип"
                width={160}
                height={40}
                priority
                style={{
                    width: 'auto',
                    height: '40px',
                    objectFit: 'contain',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.25))',
                }}
            />
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight">Кирилл Тухватуллин</div>
            <div className="text-xs text-cyan-300/80 font-semibold">WEB‑Разработчик</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className={clsx(
                'relative text-sm font-semibold transition text-white/70 hover:text-white',
                active.has(i.href) && 'text-white'
              )}
            >
              {i.label}
              <span
                className={clsx(
                  'absolute left-0 -bottom-3 h-[2px] w-full rounded-full transition-opacity',
                  active.has(i.href)
                    ? 'opacity-100 bg-gradient-to-r from-sky-400 to-fuchsia-400'
                    : 'opacity-0'
                )}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative hidden md:block">
            {openContacts && (
              <div
                className="absolute right-0 mt-2 w-56 rounded-2xl glass p-2"
                role="menu"
              >
                {contacts.map((c) => (
                  <a
                    key={c.id}
                    href={c.href}
                    className="block rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                    role="menuitem"
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    {c.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <button className="btn btn-outline px-5 py-2 hidden sm:inline-flex" onClick={() => setOpenModal(true)}>
            Заказать звонок
          </button>
        </div>
      </div>

      <Modal open={openModal} onClose={() => setOpenModal(false)} title="Оставить заявку">
        <ContactForm mode="modal" page={pathname} />
      </Modal>
    </header>
  );
}
