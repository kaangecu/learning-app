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

/** Two speech bubbles rise like lanterns over a village in the evening. */
const Chat = () => (
  <>
    <Sky id="sd" from="#f7b98f" to="#a45f93" />
    <circle cx="92" cy="128" r="40" fill="#fff0c9" />
    <Cloud x={236} y={84} c="#ffdcbd" /><Cloud x={24} y={206} s={1.2} c="#eba58f" />
    <path d="M0 352c80-60 150-50 214-18s120 20 186-20v206H0z" fill="#7d4583" />
    <g className="bob">
      <path d="M170 176h150a24 24 0 0 1 24 24v62a24 24 0 0 1-24 24h-28l-26 30-4-30h-92a24 24 0 0 1-24-24v-62a24 24 0 0 1 24-24z" fill="#fff4ec" />
      <path d="M172 208h146M172 231h146M172 254h84" stroke="#a45f93" strokeWidth="9" strokeLinecap="round" /><rect x="270" y="247" width="5" height="15" fill="#e8553f" className="flicker" />
    </g>
    <path d="M64 296h92a18 18 0 0 1 18 18v32a18 18 0 0 1-18 18h-46l-24 24v-24H64a18 18 0 0 1-18-18v-32a18 18 0 0 1 18-18z" fill="#ffd37a" />
    <g fill="#33265a"><circle cx="84" cy="330" r="7" /><circle cx="110" cy="330" r="7" /><circle cx="136" cy="330" r="7" /></g>
    <path d="M0 418c90-34 170-20 238-6s112 4 162-12v120H0z" fill="#51356f" />
    <g><path d="M232 424v-40l30-24 30 24v40z" fill="#fff4ec" /><path d="M224 388l38-32 38 32z" fill="#e8553f" /><rect x="253" y="392" width="18" height="18" fill="#ffd37a" /></g>
    <g><path d="M316 430v-30l22-18 22 18v30z" fill="#e9c6c0" /><path d="M310 403l28-24 28 24z" fill="#33265a" /><rect x="331" y="406" width="14" height="13" fill="#ffd37a" /></g>
    <path d="M0 450c120-34 270-30 400-4v74H0z" fill="#33265a" />
  </>
)

/** A tree with golden fruit, and stacks of coins that grow beside it. */
const Coins = () => (
  <>
    <Sky id="se" from="#ffe0a3" to="#ee9a7c" />
    <circle cx="316" cy="152" r="48" fill="#fff4d6" />
    <Cloud x={40} y={78} c="#fff0cf" /><Cloud x={226} y={214} s={1.2} c="#ffdab2" />
    <path d="M0 336c70-50 140-40 204-14s130 14 196-22v220H0z" fill="#6f8f63" />
    <path d="M124 420c10-50 8-84 4-126h24c-4 42-4 76 8 126z" fill="#5a3140" />
    <g className="bob"><g fill="#35705a"><circle cx="92" cy="258" r="46" /><circle cx="188" cy="254" r="48" /><circle cx="140" cy="212" r="56" /></g><g fill="#46876c"><circle cx="124" cy="200" r="30" /><circle cx="76" cy="248" r="22" /></g>
      <g fill="#ffd37a" stroke="#d9852f" strokeWidth="4"><circle cx="100" cy="270" r="13" /><circle cx="148" cy="238" r="13" /><circle cx="196" cy="272" r="13" /><circle cx="122" cy="186" r="13" /><circle cx="186" cy="214" r="13" /></g></g>
    <path d="M0 404c110-30 270-26 400-6v122H0z" fill="#3a6450" />
    <g fill="#ffd37a" stroke="#d9852f" strokeWidth="3">
      <rect x="222" y="412" width="42" height="13" rx="6" />
      <rect x="272" y="412" width="42" height="13" rx="6" /><rect x="272" y="399" width="42" height="13" rx="6" /><rect x="272" y="386" width="42" height="13" rx="6" />
      {[412, 399, 386, 373, 360, 347].map((y) => <rect key={y} x="322" y={y} width="42" height="13" rx="6" />)}
    </g>
    <path d="M0 440c130-24 280-18 400 2v78H0z" fill="#24483c" />
  </>
)

/** The globe as a hot-air balloon above a strait with a ship. */
const Globe = () => (
  <>
    <Sky id="sf" from="#ffd3a1" to="#dd8a93" />
    <Cloud x={26} y={104} s={1.1} c="#ffe8cc" /><Cloud x={296} y={172} c="#ffdcc4" /><Cloud x={30} y={258} c="#f5b9a4" />
    <rect y="356" width="400" height="164" fill="#3c7f98" />
    <path d="M0 330c50-20 96-10 122 16s6 60-30 84-60 60-92 90z" fill="#c9705f" /><path d="M400 318c-60-12-106 8-122 40s16 56 46 78 50 50 76 84z" fill="#a8406f" />
    <g className="bob">
      <path d="M166 288l22 40M234 288l-22 40" stroke="#5a3140" strokeWidth="4" />
      <circle cx="200" cy="202" r="92" fill="#4f9fb5" />
      <g fill="#f6d59a"><path d="M130 143c22-22 50-30 66-28 8 12-4 22-16 26s-4 20-18 26-20 26-34 22-14-26 2-46z" /><path d="M176 196c18-8 44-2 46 14s-14 24-18 42-14 26-22 14-2-24-10-38-10-26 4-32z" /><path d="M236 128c24 12 44 36 50 62-14 6-24-4-34 2s-22-6-20-20-10-20-8-30 4-18 12-14z" /><path d="M252 226c12-4 24 0 28 6-6 18-18 32-30 40-10-10-12-40 2-46z" /></g>
      <path d="M200 110a92 92 0 0 1 0 184 128 128 0 0 0 0-184z" fill="#1f4560" opacity=".16" />
      <rect x="184" y="326" width="32" height="24" rx="5" fill="#e8553f" />
    </g>
    <g><path d="M168 420h64l-10 20h-44z" fill="#fff4ec" /><rect x="190" y="404" width="22" height="16" fill="#ffd37a" /></g>
    <path d="M150 456h40M214 466h44M176 480h50" stroke="#ffe3b0" strokeWidth="4" strokeLinecap="round" opacity=".5" />
    <path d="M0 470c34-10 66 8 100 0s66 8 100 0 66 8 100 0 66 8 100 0v50H0z" fill="#1f4560" />
  </>
)

/** Lanterns between two trees, each with a sign from another script. */
const Scripts = () => (
  <>
    <Sky id="sg" from="#7d3f7a" to="#f2a184" />
    <g fill="#ffe9c4"><circle cx="60" cy="56" r="2.5" /><circle cx="140" cy="88" r="2" /><circle cx="258" cy="48" r="2.5" /><circle cx="346" cy="96" r="2" /></g>
    <circle cx="204" cy="330" r="62" fill="#ffe2b0" opacity=".8" />
    <path d="M0 362c80-44 150-30 210-12s120 6 190-24v194H0z" fill="#b34d72" />
    <path d="M28 460V130M372 460V130" stroke="#4a1a35" strokeWidth="16" strokeLinecap="round" /><g fill="#6a2440"><circle cx="22" cy="124" r="50" /><circle cx="378" cy="120" r="54" /></g>
    <path d="M40 158c90 74 230 74 320 0" fill="none" stroke="#4a1a35" strokeWidth="4" />
    <g className="bob" fontFamily="system-ui, sans-serif" fontSize="34" fontWeight="600" textAnchor="middle">
      {([[84, 198, 'A', '#ffd37a'], [142, 222, 'ж', '#fff4ec'], [200, 230, 'あ', '#f6b042'], [258, 222, 'ع', '#fff4ec'], [316, 198, 'क', '#ffd37a']] as const).map(([x, y, sign, c]) => (
        <g key={sign}><path d={`M${x} ${y - 14}v16`} stroke="#4a1a35" strokeWidth="4" /><rect x={x - 25} y={y} width="50" height="58" rx="15" fill={c} /><rect x={x - 13} y={y - 4} width="26" height="7" rx="3" fill="#4a1a35" /><text x={x} y={y + 41} fill="#4a1a35">{sign}</text></g>
      ))}
    </g>
    <g><path d="M150 414c18-10 36-10 50 0 14-10 32-10 50 0v-38c-18-8-36-8-50 2-14-10-32-10-50-2z" fill="#fff4ec" /><path d="M200 378v36" stroke="#6a2440" strokeWidth="3" /><path d="M162 388c10-3 20-3 28 1M162 399c10-3 20-3 28 1M210 389c8-4 18-4 28-1M210 400c8-4 18-4 28-1" stroke="#b34d72" strokeWidth="3" fill="none" /></g>
    <path d="M0 430c120-28 270-26 400 0v90H0z" fill="#6a2440" />
  </>
)

/** A path with lanterns that climbs to a flag on a summit at night. */
const Summit = () => (
  <>
    <Sky id="sh" from="#3b2f6b" to="#ef9a86" />
    <g fill="#ffe9c4"><circle cx="52" cy="60" r="2.5" /><circle cx="118" cy="104" r="2" /><circle cx="180" cy="46" r="2" /><circle cx="330" cy="70" r="2.5" /><circle cx="372" cy="150" r="2" /></g>
    <circle cx="86" cy="196" r="34" fill="#fff0c9" />
    <Cloud x={270} y={128} c="#c98a9c" /><Cloud x={14} y={250} s={1.2} c="#d98f93" />
    <path d="M0 372l96-116 70 74 60-52 174 118v124H0z" fill="#8a4a78" />
    <path d="M96 452l142-276 162 270v74H60z" fill="#5a3570" />
    <path d="M238 176l38 64-22-10-16 18-18-18-18 12z" fill="#fff4ec" />
    <path d="M150 520c10-46 120-44 108-86s-84-34-60-74 62-26 48-66c-8-24-16-40-8-104" fill="none" stroke="#f2b48f" strokeWidth="7" strokeLinecap="round" strokeDasharray="1 13" />
    <g className="flicker"><circle cx="256" cy="430" r="16" fill="#ffd37a" opacity=".35" /><circle cx="196" cy="366" r="13" fill="#ffd37a" opacity=".35" /><circle cx="246" cy="292" r="10" fill="#ffd37a" opacity=".35" /></g>
    <g fill="#ffd37a"><rect x="251" y="422" width="10" height="15" rx="3" /><rect x="192" y="359" width="8" height="13" rx="3" /><rect x="243" y="287" width="6" height="10" rx="2" /></g>
    <path d="M238 178v-46" stroke="#fff4ec" strokeWidth="4" strokeLinecap="round" /><path className="bob" d="M240 132c14-7 22 7 38 0v24c-16 7-24-7-38 0z" fill="#e8553f" />
    <path d="M0 440c90-30 180-10 260 6s100 6 140-8v82H0z" fill="#2a2352" />
    <g fill="#1d1840"><path d="M20 466l22-68 22 68z" /><path d="M58 474l16-50 16 50z" /><path d="M334 462l20-62 20 62z" /></g>
  </>
)

const scenes: Record<TopicId, () => ReactNode> = { agents: Agents, aws: Aws, react: Rings, saa: Summit, aiuse: Chat, money: Coins, world: Globe, lang: Scripts }

export function Scene({ topic, y = 0, h = 520 }: { topic: TopicId; y?: number; h?: number }) {
  const S = scenes[topic]
  return (
    <svg className="scene" viewBox={`0 ${y} 400 ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true"><S /></svg>
  )
}
