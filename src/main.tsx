import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'

import App from './App'
import Home from './pages/Home'
import Drift  from './pages/Drift'
import TimeAttack from './pages/TimeAttack'
import Forza from './pages/Forza'
 

  


const router = createBrowserRouter([
  {path: '/', element: <App />, children: [
    {index: true, element: <Home />},
    {path: '/drift', element: <Drift />},
    {path: '/timeattack', element: <TimeAttack />},
    {path: '/forza', element: <Forza />}
  ]},
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
