import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

/**
 * Entry point for the Hangman React application.
 *
 * Creates the React root using the root element in index.html
 * and renders the main App component inside React StrictMode.
 *
 * StrictMode helps identify potential problems during development.
 */

// Creates the React root and renders the application.
createRoot(document.getElementById('root')!).render(
  // Enables additional development checks.
  <StrictMode>
    {/* Renders the main Hangman application. */}
    <App />
  </StrictMode>,
)