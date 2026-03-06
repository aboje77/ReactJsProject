/* 
  Application entry point
  - Bootstraps the React app into #root using React 18+ createRoot API
  - Wraps the tree in StrictMode to surface potential issues during development
*/

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// Mount the root React tree into the DOM
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
