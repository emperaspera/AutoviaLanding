import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import CarMarketplaceLanding from "./CarMarketplaceLanding.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CarMarketplaceLanding />
  </StrictMode>,
)
