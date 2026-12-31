import { Outlet } from 'react-router'

// TEMPORAL: login deshabilitado para previsualizar el panel.
// Restaurar la verificación con useAuth y Navigate antes de publicar.
export function RequireAuth() {
  return <Outlet />
}
