import type { RouteObject } from 'react-router-dom';
import { GenericComposedPage } from '@/pages/GenericComposedPage';

export const composedComponentRoutes: RouteObject[] = [
  { path: 'navbar', element: <GenericComposedPage slug="navbar" /> },
  { path: 'footer', element: <GenericComposedPage slug="footer" /> },
  { path: 'hero', element: <GenericComposedPage slug="hero" /> },
  { path: 'sidebar', element: <GenericComposedPage slug="sidebar" /> },
  { path: 'form', element: <GenericComposedPage slug="form" /> },
  { path: 'data-display', element: <GenericComposedPage slug="data-display" /> },
];
