import React from "react";
import { createBrowserRouter } from "react-router";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DashboardPrincipal from "./pages/DashboardPrincipal";
import CreateProject from "./pages/CreateProject";
import ProjectView from "./pages/ProjectView";
import PlanoDetail from "./pages/PlanoDetail";
import Documentos from "./pages/Documentos";
import Reportes from "./pages/Reportes";
import Usuarios from "./pages/Usuarios";
import NotFound from "./pages/NotFound";
import ErrorBoundary from "./pages/ErrorBoundary";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/dashboard-principal",
    Component: DashboardPrincipal,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/crear-proyecto",
    Component: CreateProject,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/proyecto/:id",
    Component: ProjectView,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/proyecto/:id/plano/:planoId",
    Component: PlanoDetail,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/documentos",
    Component: Documentos,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/reportes",
    Component: Reportes,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/usuarios",
    Component: Usuarios,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);