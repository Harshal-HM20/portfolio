import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'normalize.css'
import { MotionConfig } from 'framer-motion'
import App from './App'

const repoBase = window.location.hostname.endsWith(".github.io")
  ? `/${window.location.pathname.split("/").filter(Boolean)[0] || ""}`
  : "";

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={repoBase}>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </BrowserRouter>
)
