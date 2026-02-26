import type { Metadata } from 'next';
import AdminClient from './ui/AdminClient';

export const metadata: Metadata = {
  title: 'Админ‑панель',
  robots: {
    index: false,
    follow: false,
    nocache: true
  }
};

export default function AdminPage() {
  return <AdminClient />;
}
