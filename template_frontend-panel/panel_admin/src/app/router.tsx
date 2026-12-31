import { createBrowserRouter } from 'react-router'
import { PanelLayout } from '../layouts/PanelLayout'
import { LoginPage } from '../features/auth/LoginPage'
import { RequireAuth } from '../features/auth/RequireAuth'
import { HomePage } from '../features/home/HomePage'
import { ProductsPage } from '../features/products/ProductsPage'
import { ThemesPage } from '../features/themes/ThemesPage'
import { DesignPage } from '../features/design/DesignPage'
import { SettingsPage } from '../features/settings/SettingsPage'
import { ProfilePage } from '../features/profile/ProfilePage'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <PanelLayout />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/productos', element: <ProductsPage /> },
          { path: '/tema', element: <ThemesPage /> },
          { path: '/diseno', element: <DesignPage /> },
          { path: '/configuracion', element: <SettingsPage /> },
          { path: '/perfil', element: <ProfilePage /> },
        ],
      },
    ],
  },
])
