import type { Tab } from '../App'

const tabs: { at: Tab; name: string; icon: string }[] = [
  { at: 'home', name: 'Today', icon: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4' },
  { at: 'learn', name: 'Learn', icon: 'M12 6.5C10 4.8 6.5 4.2 3 4.5v14c3.5-.3 7 .3 9 2 2-1.7 5.5-2.3 9-2v-14c-3.5-.3-7 .3-9 2zM12 6.5v14' },
  { at: 'train', name: 'Practice', icon: 'M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM7.5 12.3l3 3 6-6.3' },
  { at: 'you', name: 'You', icon: 'M12 3a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM3.5 21c.6-3.8 4-6 8.5-6s7.9 2.2 8.5 6' },
]

/** The bar at the bottom of the four main screens. */
export const Tabs = ({ at, pick }: { at: Tab; pick: (t: Tab) => void }) => (
  <nav className="tabs" aria-label="Main">
    {tabs.map((t) => (
      <button key={t.at} aria-current={t.at === at ? 'page' : undefined} onClick={() => pick(t.at)}>
        <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.icon} /></svg></i>{t.name}
      </button>
    ))}
  </nav>
)
