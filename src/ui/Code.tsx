const TOKEN = /(\/\/.*)|("[^"]*"|'[^']*')|\b(const|let|function|return|if|for|new|await|throw|extends|async)\b|(\b\d+\b)|(____)/g

/** Small highlighter for the short snippets in lessons. Builds elements, never HTML strings. */
export function Line({ text }: { text: string }) {
  const out = []
  let at = 0
  for (const m of text.matchAll(TOKEN)) {
    out.push(text.slice(at, m.index))
    const kind = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 'n' : 'gap'
    out.push(<span key={m.index} className={`t-${kind}`}>{kind === 'gap' ? '      ' : m[0]}</span>)
    at = m.index + m[0].length
  }
  return <>{out}{text.slice(at) || (out.length ? '' : ' ')}</>
}

export const Code = ({ text }: { text: string }) => (
  <pre className="code" tabIndex={0}><code>{text.split('\n').map((l, i) => <span className="ln" key={i}><Line text={l} /></span>)}</code></pre>
)
