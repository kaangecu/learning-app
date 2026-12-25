import type { ReactNode } from 'react'
import type { TopicId } from '../../content/types'

const Sky = ({ id, from, to }: { id: string; from: string; to: string }) => (
  <>
    <defs>
      <linearGradient id={id} x2="0" y2="1"><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
    </defs>
    <rect width="400" height="520" fill={`url(#${id})`} />
  </>
)
const Cloud = ({ x, y, s = 1, c }: { x: number; y: number; s?: number; c: string }) => (
  <g className="drift" style={{ animationDuration: `${16 + (x % 9)}s` }}>
    <path transform={`translate(${x} ${y}) scale(${s})`} fill={c} d="M0 24a14 14 0 0 1 12-22 20 20 0 0 1 36-2 16 16 0 0 1 26 8 12 12 0 0 1 4 16z" />
  </g>
)

/** A lantern-carrying robot walking home over evening hills. */
const Agents = () => (
  <>
    <Sky id="sa" from="#ffcf9d" to="#f07f73" />
    <circle cx="282" cy="150" r="58" fill="#fff0c9" />
    <Cloud x={36} y={92} c="#ffe3c4" /><Cloud x={226} y={196} s={1.3} c="#ffd3b4" />
    <path d="M0 300c50-54 92-60 142-22s96 20 142-22 84-26 116 0v264H0z" fill="#dd6872" />
    <path d="M0 352c70-46 128-34 196-4s136 24 204-26v198H0z" fill="#a8406f" />
    <path d="M60 520c30-70 120-84 128-128 5-26-34-34-20-58" fill="none" stroke="#c9587c" strokeWidth="16" strokeLinecap="round" />
    <g className="bob">
      <circle cx="262" cy="352" r="44" fill="#ffd37a" opacity=".32" />
      <path d="M187 389v22M211 389v22" stroke="#3a1734" strokeWidth="9" strokeLinecap="round" />
      <rect x="170" y="332" width="58" height="60" rx="16" fill="#fff4ec" /><path d="M170 348c0-9 7-16 16-16h8v60h-8c-9 0-16-7-16-16z" fill="#e9c6c0" />
      <rect x="166" y="280" width="66" height="46" rx="18" fill="#fff4ec" /><rect x="178" y="292" width="46" height="22" rx="11" fill="#3a1734" />
      <circle cx="192" cy="303" r="4.5" fill="#ffd37a" /><circle cx="210" cy="303" r="4.5" fill="#ffd37a" />
      <path d="M199 280v-14" stroke="#3a1734" strokeWidth="4" /><circle cx="199" cy="262" r="6" fill="#e8553f" />
      <path d="M226 352l34-10" stroke="#fff4ec" strokeWidth="10" strokeLinecap="round" />
      <path d="M262 334v10" stroke="#3a1734" strokeWidth="3" /><rect x="252" y="344" width="20" height="24" rx="5" fill="#ffd37a" stroke="#3a1734" strokeWidth="3" />
    </g>
    <path d="M0 440c96-50 176-24 254-2s110 8 146-14v96H0z" fill="#5a1f4f" />
    <g fill="#421439"><path d="M330 452l20-62 20 62z" /><path d="M356 462l16-48 16 48z" /><path d="M24 462l18-56 18 56z" /></g>
  </>
)

/** A harbour at dusk: a lighthouse and a ship loaded with containers. */
const Aws = () => (
  <>
    <Sky id="sb" from="#ffd9a0" to="#e98d86" />
    <circle cx="110" cy="200" r="50" fill="#fff0c9" />
    <Cloud x={200} y={86} s={1.2} c="#ffe8c8" /><Cloud x={20} y={120} c="#ffdcbc" />
    <path d="M0 276c60-26 110-16 160-6s150-18 240 2v60H0z" fill="#c76a80" />
    <rect y="300" width="400" height="220" fill="#2f6f7a" /><path d="M66 306h88M54 322h112M78 338h64" stroke="#ffe3b0" strokeWidth="5" strokeLinecap="round" opacity=".7" />
    <path d="M318 236L120 196v44z" fill="#fff0c9" opacity=".35" />
    <path d="M298 330l8-92h34l8 92z" fill="#fff4ec" /><path d="M303 276h40l3 26h-46z" fill="#e8553f" /><path d="M328 238h12l8 92h-14z" fill="#3a1734" opacity=".14" />
    <rect x="304" y="214" width="38" height="24" rx="4" fill="#ffd37a" /><path d="M298 214l25-20 25 20z" fill="#5a1f4f" />
    <path d="M256 344c24-22 104-24 144-10v40H250z" fill="#5a1f4f" />
    <g className="bob">
      <g><rect x="62" y="340" width="34" height="24" fill="#e8553f" /><rect x="98" y="340" width="34" height="24" fill="#f6b042" /><rect x="134" y="340" width="34" height="24" fill="#7a2f63" /><rect x="80" y="314" width="34" height="24" fill="#fff4ec" /><rect x="116" y="314" width="34" height="24" fill="#e8553f" /></g>
      <rect x="178" y="312" width="30" height="52" rx="4" fill="#fff4ec" /><rect x="184" y="320" width="18" height="9" fill="#3a1734" />
      <path d="M40 364h186l-18 38H64z" fill="#3a1734" /><path d="M46 376h174l-3 8H50z" fill="#e8553f" />
    </g>
    <path d="M0 404c34-10 66 10 100 0s66 10 100 0 66 10 100 0 66 10 100 0v116H0z" fill="#225862" /><path d="M0 452c34-10 66 10 100 0s66 10 100 0 66 10 100 0 66 10 100 0v68H0z" fill="#184550" />
  </>
)

/** A camp under a sky where three rings turn around a bright star. */
const Rings = () => (
  <>
    <Sky id="sc" from="#6d3a78" to="#f39a80" />
    <g fill="#ffe9c4"><circle cx="50" cy="70" r="2.5" /><circle cx="120" cy="40" r="2" /><circle cx="330" cy="56" r="2.5" /><circle cx="366" cy="130" r="2" /><circle cx="34" cy="180" r="2" /><circle cx="300" cy="250" r="2" /></g>
    <g fill="none" stroke="#ffd9b0" strokeWidth="5"><ellipse cx="200" cy="170" rx="112" ry="42" /><ellipse cx="200" cy="170" rx="112" ry="42" transform="rotate(60 200 170)" /><ellipse cx="200" cy="170" rx="112" ry="42" transform="rotate(120 200 170)" /></g>
    <circle cx="200" cy="170" r="20" fill="#fff0c9" /><circle cx="312" cy="170" r="9" fill="#e8553f" /><circle cx="144" cy="73" r="9" fill="#f6b042" />
    <path d="M0 352c76-52 138-24 200-10s124 4 200-32v210H0z" fill="#a8406f" />
    <g><path d="M112 420l66-96 66 96z" fill="#f6b042" /><path d="M178 324l66 96h-36z" fill="#d9852f" /><path d="M178 352l24 68h-48z" fill="#3a1734" /></g>
    <circle cx="290" cy="412" r="40" fill="#ffd37a" opacity=".25" /><path d="M272 424l36-8M272 416l36 8" stroke="#3a1734" strokeWidth="7" strokeLinecap="round" /><path className="flicker" d="M290 376c14 16 14 24 8 36h-16c-8-10-2-20 8-36z" fill="#e8553f" />
    <path d="M0 424c110-24 260-20 400 0v96H0z" fill="#5a1f4f" />
  </>
)

const scenes: Record<TopicId, () => ReactNode> = { agents: Agents, aws: Aws, react: Rings }

export function Scene({ topic, y = 0, h = 520 }: { topic: TopicId; y?: number; h?: number }) {
  const S = scenes[topic]
  return (
    <svg className="scene" viewBox={`0 ${y} 400 ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true"><S /></svg>
  )
}
