import { useEffect, useRef, useState } from 'react'
const src = (id: string) =>
  import.meta.env.BASE_URL + 'practice-examples/' + id + '.png'
const sizes: Record<string, number[]> = {
  architecture: [1088, 1022],
  basics: [1120, 940],
  blocks: [1030, 995],
  code: [1120, 940],
  commands: [1173, 932],
  editing: [848, 542],
  entry: [1000, 521],
  fixed: [848, 578],
  form: [1077, 1020],
  format0: [802, 171],
  format1: [802, 102],
  format2: [802, 193],
  format3: [802, 214],
  format4: [802, 352],
  format5: [802, 259],
  format6: [802, 223],
  format7: [802, 380],
  format8: [802, 400],
  format9: [802, 396],
  hit: [1000, 1228],
  home: [1221, 848],
  initial: [848, 542],
  keys: [1043, 972],
  lab1: [1000, 1111],
  lab2: [1000, 1046],
  lab3: [1000, 1478],
  lab4: [1000, 1578],
  lab5: [1000, 1949],
  lab6: [1000, 855],
  lab7: [1000, 1190],
  loop: [1003, 957],
  mini_projects: [1120, 940],
  miss: [1000, 1228],
  off: [848, 562],
  post: [1048, 942],
  projects_y1: [1120, 940],
  projects_y2: [1120, 940],
  projects_y3: [1120, 940],
  review: [1000, 3747],
  revise: [1000, 1228],
  running: [848, 542],
  saved: [848, 542],
  sql: [952, 730],
  start: [1120, 940],
  typed: [1120, 940],
  wrong: [1120, 940],
}
export function Shot({
  id,
  label,
  marks = [],
  hero = false,
  active,
  choose,
  notes,
}: {
  id: string
  label: string
  marks?: number[][]
  hero?: boolean
  active?: number
  choose?: (i: number) => void
  notes?: string[]
}) {
  const [selected, set] = useState(-1)
  const n = active ?? selected
  const modal = useRef<HTMLDialogElement>(null)
  return (
    <figure className="evidence">
      <div className="frame">
        <button
          className="plate"
          aria-label={'Enlarge ' + label}
          onClick={() => modal.current?.showModal()}
        >
          <img
            width={sizes[id][0]}
            height={sizes[id][1]}
            loading={hero ? 'eager' : 'lazy'}
            src={src(id)}
            alt={label}
          />
        </button>
        {marks.map(([x, y], i) => (
          <button
            key={i}
            className="pin"
            aria-label={notes?.[i] ?? 'Explore category ' + (i + 1)}
            aria-pressed={n === i}
            onClick={() => (choose ? choose(i) : set(n === i ? -1 : i))}
            style={{ left: x + '%', top: y + '%' }}
          >
            {i + 1}
          </button>
        ))}
      </div>
      {notes && (
        <div className="annotation" aria-live="polite">
          {notes[n] ?? 'Choose a number to inspect the interface.'}
        </div>
      )}
      <figcaption>{label}　↗ Zoom</figcaption>
      <dialog
        aria-label={label}
        ref={modal}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close()
        }}
      >
        <div>
          <button onClick={() => modal.current?.close()}>Close ×</button>
          {label}
        </div>
        <img loading="lazy" src={src(id)} alt={label} />
      </dialog>
    </figure>
  )
}
export function Reel({ frames }: { frames: string[][] }) {
  const [n, set] = useState(0),
    [run, play] = useState(false)
  useEffect(() => {
    if (run) {
      const t = setInterval(() => set((i) => (i + 1) % frames.length), 2600)
      return () => clearInterval(t)
    }
  }, [run, frames.length])
  return (
    <div className="reel">
      <Shot id={frames[n][0]} label={frames[n][1]} />
      <button onClick={() => play(!run)}>
        {run ? 'Pause' : 'Play sequence'}
      </button>
      {frames.map(([id, text], i) => (
        <button
          key={id}
          aria-label={text}
          aria-pressed={n === i}
          onClick={() => {
            play(false)
            set(i)
          }}
        >
          {i + 1}
        </button>
      ))}
    </div>
  )
}
export function Detail({
  id,
  y,
  x = 50,
}: {
  id: string
  y: number
  x?: number
}) {
  return (
    <div
      aria-hidden="true"
      className="magnify"
      style={{
        backgroundImage: 'url(' + src(id) + ')',
        backgroundPosition: x + '% ' + y + '%',
      }}
    />
  )
}
