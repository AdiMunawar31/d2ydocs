import type { RouteObject } from 'react-router-dom';
import { PlaceholderPage } from '@/pages/PlaceholderPage';

export const patternRoutes: RouteObject[] = [
  { path: 'pricing', element: <PlaceholderPage title="Pricing Pattern" category="Patterns" /> },
  { path: 'testimonials', element: <PlaceholderPage title="Testimonials Pattern" category="Patterns" /> },
  { path: 'faq', element: <PlaceholderPage title="FAQ Pattern" category="Patterns" /> },
  { path: 'stats', element: <PlaceholderPage title="Stats Pattern" category="Patterns" /> },
];
