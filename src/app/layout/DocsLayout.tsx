import { Outlet } from 'react-router-dom';
import { DocsSidebar } from '@/features/docs/layout/DocsSidebar';
import { DocsContent } from '@/features/docs/layout/DocsContent';

export function DocsLayout() {
  return (
    <div className="flex pt-16">
      <DocsSidebar />
      <DocsContent>
        <Outlet />
      </DocsContent>
    </div>
  );
}
