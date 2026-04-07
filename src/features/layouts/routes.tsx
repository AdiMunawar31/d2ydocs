import type { RouteObject } from "react-router-dom";
import { PlaceholderPage } from "@/pages/PlaceholderPage";

export const layoutRoutes: RouteObject[] = [
  {
    path: "dashboard",
    element: <PlaceholderPage title="Dashboard Layout" category="Layouts" />,
  },
  {
    path: "auth",
    element: <PlaceholderPage title="Auth Layout" category="Layouts" />,
  },
  {
    path: "marketing",
    element: <PlaceholderPage title="Marketing Layout" category="Layouts" />,
  },
  {
    path: "docs",
    element: <PlaceholderPage title="Docs Layout" category="Layouts" />,
  },
];
