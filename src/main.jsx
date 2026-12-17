import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <ErrorBoundary zone="Phiếu Học Tập Toán 2 – KNTT">
    <App />
  </ErrorBoundary>,
)
