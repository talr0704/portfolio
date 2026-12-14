import { useEffect, useRef, useState } from 'react'
const src = (id: string) =>
  import.meta.env.BASE_URL + 'practice-examples/' + id + '.png'
export function Shot({
  id,
  label,
  marks = [],
  hero = false,
}: {
  id: string
  label: string
  marks?: number[][]
  hero?: boolean
}) {
  const modal = useRef<HTMLDialogElement>(null)
  return (
    <figure className="evidence">
      <button
        className="plate"
        aria-label={'Enlarge ' + label}
        onClick={() => modal.current?.showModal()}
      >
        <img loading={hero ? 'eager' : 'lazy'} src={src(id)} alt={label} />
        {marks.map(([x, y], i) => (
          <span key={i} style={{ left: x + '%', top: y + '%' }}>
            {i + 1}
          </span>
        ))}
      </button>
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
