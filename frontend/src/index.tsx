import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// Import MUI ThemeProvider and custom theme
import { ThemeProvider, CssBaseline } from '@mui/material'
import web3Theme from './Utils/theme'

const rootElement = document.getElementById('root')
if (!rootElement) {
  // TODO: Add a development safeguard if the root element is missing:
  // - Create a new div element with document.createElement('div')
  // - Set its innerHTML to include an <h1> with the text "Missing Root Element" and a <p> with the text "The root element was not found. Please check your index.html."
  // - Append the div to document.body
  // - Throw an error with the message "Root element not found" to halt execution
  
  const errorDiv = document.createElement('div')
  
  errorDiv.innerHTML = `
    <h1>Missing Root Element</h1>
    <p>The root element was not found. Please check your index.html.</p>
  `
  
  errorDiv.style.cssText = 'padding: 20px; margin: 20px; border: 2px solid red; background-color: #ffeeee; color: #cc0000; font-family: Arial, sans-serif;'
  
  document.body.appendChild(errorDiv)
  
  throw new Error('Root element not found')
}

const root = ReactDOM.createRoot(rootElement)
root.render(
  <React.StrictMode>
    <ThemeProvider theme={web3Theme}>
      <CssBaseline /> {/* Ensures consistent baseline styles for dark mode */}
      <App />
    </ThemeProvider>
  </React.StrictMode>
)