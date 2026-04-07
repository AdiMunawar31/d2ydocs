import type { RouteObject } from "react-router-dom";
import { ButtonDocsPage } from "./button";
import { GenericComponentPage } from "@/pages/GenericComponentPage";

/**
 * Route definitions for all base components.
 * Button is fully implemented; others use a generic placeholder.
 */
export const baseComponentRoutes: RouteObject[] = [
  { path: "button", element: <ButtonDocsPage /> },
  { path: "textfield", element: <GenericComponentPage slug="textfield" /> },
  { path: "checkbox", element: <GenericComponentPage slug="checkbox" /> },
  { path: "switch", element: <GenericComponentPage slug="switch" /> },
  { path: "radio", element: <GenericComponentPage slug="radio" /> },
  { path: "select", element: <GenericComponentPage slug="select" /> },
  { path: "toggle", element: <GenericComponentPage slug="toggle" /> },
  { path: "toast", element: <GenericComponentPage slug="toast" /> },
  { path: "card", element: <GenericComponentPage slug="card" /> },
  { path: "modal", element: <GenericComponentPage slug="modal" /> },
  { path: "tab", element: <GenericComponentPage slug="tab" /> },
  { path: "accordion", element: <GenericComponentPage slug="accordion" /> },
];
