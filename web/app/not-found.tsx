import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="glass rounded-3xl p-10 md:p-16 text-center">
      <div className="text-7xl font-extrabold">404</div>
      <h1 className="mt-4 text-2xl font-extrabold">Страница не найдена</h1>
      <p className="mt-3 muted">Возможно, ссылка устарела или страница была перемещена.</p>
      <div className="mt-7 flex justify-center gap-3">
        <Link href="/" className="btn btn-primary">На главную</Link>
        <Link href="/contacts" className="btn btn-outline">Связаться</Link>
      </div>
    </div>
  );
}
