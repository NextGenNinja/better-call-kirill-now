import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import {contacts} from "@/lib/site";

export const metadata: Metadata = {
  title: 'Контакты',
  description: 'Свяжитесь любым удобным способом или отправьте заявку через форму.'
};

export default async function ContactsPage() {

  return (
    <div className="container-x pt-10 space-y-8">
      <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 md:p-12 backdrop-blur-xl">
        <h1 className="h1">Контакты</h1>
        <p className="mt-4 muted">Свяжитесь со мной, поделитесь своими смелыми идеями и я вам помогу их реализовать!</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 lg:col-span-2 backdrop-blur-xl">
          <h2 className="text-2xl font-extrabold">Форма обратной связи</h2>
          <p className="mt-2 muted">Опишите задачу — отвечу с предложением по структуре, срокам и стоимости.</p>
          <div className="mt-6">
            <ContactForm mode="page" page="/contacts" />
          </div>
        </div>

        <aside className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
          <div className="mt-4 grid gap-2">
              <h2 className="text-xl font-extrabold">Способы связи</h2>
              <div className="mt-5 grid gap-4 text-sm">
                  <a className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white/80 hover:bg-white/10" href={`tel:${contacts.phone.replace(/[^+\d]/g, '')}`}>
                      <div className="text-white/55">Телефон</div>
                      <div className="mt-1 font-semibold">{contacts.phone}</div>
                  </a>

                  <a className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white/80 hover:bg-white/10" href={contacts.gmail}>
                      <div className="text-white/55">Почта</div>
                      <div className="mt-1 font-semibold">indahaaaaas@gmail.com</div>
                  </a>

                  <div className="grid gap-3 sm:grid-cols-2">
                      {[
                          { label: 'Telegram', href: contacts.telegram },
                          { label: 'WhatsApp', href: contacts.whatsapp },
                          { label: 'VK', href: contacts.vk },
                      ].map((x) => (
                          <a
                              key={x.label}
                              className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white/80 hover:bg-white/10"
                              href={x.href}
                              target="_blank"
                              rel="noopener noreferrer"
                          >
                              <div className="text-white/55">{x.label}</div>
                              <div className="mt-1 font-semibold">Открыть</div>
                          </a>
                      ))}
                  </div>
              </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
