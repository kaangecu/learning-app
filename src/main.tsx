import '@fontsource-variable/figtree/wght.css'
import '@fontsource-variable/gabarito/wght.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const root = createRoot(document.getElementById('root')!)
// Loads the lessons too. It fails only on a first visit with a poor connection: later they are on the phone.
import('./App').then(
  ({ App }) => root.render(<StrictMode><App /></StrictMode>),
  () => root.render(<main className="lost"><h1>The lessons did not load</h1><p>Check your connection. Once they are here, the app works without one.</p><button className="btn" onClick={() => location.reload()}>Try again</button></main>),
)
// Ask Chrome not to clear progress when the phone runs low on space.
navigator.storage?.persist?.().catch(() => {})
