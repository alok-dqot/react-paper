import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CustomRouter from './routes.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CustomRouter />
  </StrictMode>,
)
