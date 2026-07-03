import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout.jsx";
import { ProtectedRoute } from "./components/routing/ProtectedRoute.jsx";
import { PublicRoute } from "./components/routing/PublicRoute.jsx";
import { DashboardPage } from "./pages/DashboardPage.jsx";
import { AlumniPage } from "./pages/AlumniPage.jsx";
import { EventsPage } from "./pages/EventsPage.jsx";
import { JobsPage } from "./pages/JobsPage.jsx";
import { LoginPage } from "./pages/LoginPage.jsx";
import { SignupPage } from "./pages/SignupPage.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />
  },
  {
    path: "/login",
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    )
  },
  {
    path: "/signup",
    element: (
      <PublicRoute>
        <SignupPage />
      </PublicRoute>
    )
  },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/dashboard",
        element: <DashboardPage />
      },
      {
        path: "/alumni",
        element: <AlumniPage />
      },
      {
        path: "/events",
        element: <EventsPage />
      },
      {
        path: "/jobs",
        element: <JobsPage />
      }
    ]
  }
]);
