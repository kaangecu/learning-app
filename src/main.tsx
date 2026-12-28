import '@fontsource-variable/figtree/wght.css'
import '@fontsource-variable/gabarito/wght.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { checkPass } from './key'
import { codeIn } from './me'
import { Join } from './screens/Join'
import { KeyForm } from './ui/KeyForm'
import './style.css'

const root = createRoot(document.getElementById('root')!)
const code = codeIn(location.hash)
// Loads the lessons too. It fails only on a first visit, without the key or with a poor connection: later they are on the phone.
if (code) root.render(<Join code={code} />)
else import('./App').then(
  ({ App }) => root.render(<StrictMode><App /></StrictMode>),
  async () => root.render(await checkPass() === 'needed'
    ? <main className="lost"><h1>This app is by invitation</h1><p>Enter the code you got, once on each device.</p><KeyForm /></main>
    : <main className="lost"><h1>The lessons did not load</h1><p>Check your connection. Once they are here, the app works without one.</p><button className="btn" onClick={() => location.reload()}>Try again</button></main>),
)
// The ring that shows the focus helps whoever uses a keyboard. After a tap it only looks like an error.
addEventListener('pointerdown', () => { document.documentElement.dataset.tapped = '' }, true)
addEventListener('keydown', (e) => { if (e.key === 'Tab' || e.key.startsWith('Arrow')) delete document.documentElement.dataset.tapped }, true)
// Ask Chrome not to clear progress when the phone runs low on space.
navigator.storage?.persist?.().catch(() => {})
