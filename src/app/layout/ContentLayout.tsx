import { Outlet } from 'react-router-dom';

export function ContentLayout() {
  return (
    <div className="pt-16">
      <Outlet />
    </div>
  );
}
