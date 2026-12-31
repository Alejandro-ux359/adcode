import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import './index.css'
import { Providers } from './app/Providers'
import { router } from './app/router'
import { getProfileState } from './features/profile/profile-store'

// Aplica el modo oscuro guardado al iniciar la aplicación para que
// persista en todo el panel, no solo en la página de perfil.
const initial = getProfileState()
if (initial.darkMode) {
  document.documentElement.classList.add('dark')
} else {
  document.documentElement.classList.remove('dark')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  </StrictMode>,
)
