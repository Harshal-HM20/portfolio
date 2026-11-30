import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import 'normalize.css'
import { MotionConfig } from 'framer-motion'
import App from './App'

// HashRouter keeps every page working on GitHub Pages, even after a refresh.
createRoot(document.getElementById('root')).render(
  <HashRouter>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </HashRouter>
)
