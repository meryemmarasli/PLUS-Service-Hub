import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './carbon.css'
import App from './App.tsx'
import { SupabaseProvider } from './contexts/SupabaseProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SupabaseProvider>
      <App />
    </SupabaseProvider>
  </StrictMode>,
)
