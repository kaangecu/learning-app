/** A few settings to choose one from. */
export const Picks = <T extends string>({ label, value, options, onPick, disabled }: { label: string; value: T; options: Record<T, string>; onPick: (v: T) => void; disabled?: boolean }) => (
  <div className="picks" role="radiogroup" aria-label={label}>
    {(Object.entries(options) as [T, string][]).map(([id, name]) => <button key={id} role="radio" aria-checked={value === id} disabled={disabled} onClick={() => onPick(id)}>{name}</button>)}
  </div>
)
