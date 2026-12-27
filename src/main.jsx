import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import './flight.css'

// The HTML ships with the page's text for crawlers; the app replaces it with the live version
const root = document.getElementById('root')
root.replaceChildren()
root.dataset.live = ''
ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
