import type { RouteObject } from "react-router-dom";
import { MainLayout } from "@/app/layout/MainLayout";
import { DocsLayout } from "@/app/layout/DocsLayout";
import { ContentLayout } from "@/app/layout/ContentLayout";
import { HomePage } from "@/pages/HomePage";
import { ThemesPage } from "@/pages/ThemesPage";
import { baseComponentRoutes } from "@/features/base-components/routes";
import { composedComponentRoutes } from "@/features/components/routes";
import { layoutRoutes } from "@/features/layouts/routes";
import { patternRoutes } from "@/features/patterns/routes";

export const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      // Home page — full width, no sidebar
      {
        element: <ContentLayout />,
        children: [{ index: true, element: <HomePage /> }],
      },
      // Docs pages — sidebar + content
      {
        path: "docs",
        element: <DocsLayout />,
        children: [
          { path: "base-components", children: baseComponentRoutes },
          { path: "components", children: composedComponentRoutes },
          { path: "layouts", children: layoutRoutes },
          { path: "patterns", children: patternRoutes },
          { path: "themes", element: <ThemesPage /> },
        ],
      },
    ],
  },
];
