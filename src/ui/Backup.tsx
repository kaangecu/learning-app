import { useRef, useState } from 'react'
import { backupDue, type Progress } from '../engine'
import { useWho } from '../me'
import { canBackUp, readBackup, restore, saveBackup, today, useProgress } from '../store'

/** With `prompt` it shows only when a backup is due. Without, it always shows, with restore. */
export function Backup({ prompt }: { prompt?: boolean }) {
  const p = useProgress()
  const [said, setSaid] = useState('')
  const [found, setFound] = useState<Progress | null>(null)
  const file = useRef<HTMLInputElement>(null)
  // With a profile there is a copy online, so nobody has to be asked for one.
  const online = useWho().is === 'in'
  const due = !online && backupDue(p, today())
  if (prompt && !said && (!due || !canBackUp)) return null

  const save = async () => setSaid((await saveBackup()) === 'saved' ? 'Backup made. Keep the file somewhere off this phone.' : 'No backup was made.')
  const size = (x: Progress) => `${Object.keys(x.cards).length} questions and ${x.points} points`

  return (
    <div className={prompt ? 'backup ask' : 'backup'}>
      <p>{said || (prompt ? 'Your progress lives only on this phone. Save a copy?' : !canBackUp ? 'Backups work in the installed app.' : p.backup ? `Last backup: ${p.backup}.` : online ? 'You can also keep your progress in a file.' : 'No backup yet. Your progress lives only on this phone.')}</p>
      {canBackUp && !(prompt && said) && !found && (
        <div className="btns">
          <button className="btn ghost" onClick={save}>Save a backup</button>
          {!prompt && <button className="btn ghost" onClick={() => file.current?.click()}>Restore</button>}
        </div>
      )}
      {!prompt && (
        <input ref={file} type="file" accept=".txt,.json,text/plain,application/json" hidden aria-label="Backup file" onChange={async (e) => {
          const f = e.target.files?.[0]
          e.target.value = ''
          if (!f) return
          const got = await readBackup(f)
          setFound(got)
          setSaid(got ? `This backup has ${size(got)}. This phone has ${size(p)}. Restoring replaces what is on this phone.` : 'That file is not a backup from this app. Nothing changed.')
        }} />
      )}
      {found && <div className="btns"><button className="btn" onClick={() => { restore(found); setFound(null); setSaid('Backup restored.') }}>Replace</button><button className="btn ghost" onClick={() => { setFound(null); setSaid('Nothing changed.') }}>Cancel</button></div>}
    </div>
  )
}
