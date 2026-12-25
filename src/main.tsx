import '@fontsource-variable/figtree/wght.css'
import '@fontsource-variable/gabarito/wght.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './style.css'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
// Ask Chrome not to clear progress when the phone runs low on space.
navigator.storage?.persist?.().catch(() => {})
