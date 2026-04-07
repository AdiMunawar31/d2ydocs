import { Outlet } from 'react-router-dom';
import { DocsHeader } from '@/features/docs/layout/DocsHeader';

export function MainLayout() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <DocsHeader />
      <Outlet />
    </div>
  );
}
