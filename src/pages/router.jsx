import { createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout.jsx";
import ProtectedRoute from "../components/layout/ProtectedRoute.jsx";

import DiscoverPage from "./DiscoverPage.jsx";
import ContainerDetailPage from "./ContainerDetailPage.jsx";
import CreateContainerPage from "./CreateContainerPage.jsx";
import AboutPage from "./AboutPage.jsx";
import LoginPage from "./LoginPage.jsx";
import RegisterPage from "./RegisterPage.jsx";
import EditContainerPage from "./EditContainerPage.jsx";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <Navigate to="/discover" replace /> },
      { path: "/discover", element: <DiscoverPage /> },
      { path: "/about", element: <AboutPage /> },

      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },

      { path: "/containers/:id", element: <ContainerDetailPage /> },

      {
        path: "/containers/:id/edit",
        element: (
          <ProtectedRoute>
            <EditContainerPage />
          </ProtectedRoute>
        ),
      },


      {
        path: "/create",
        element: (
          <ProtectedRoute>
            <CreateContainerPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
