'use client'
import { useEffect, useRef, useState } from 'react'
import { CdBrowser } from './cdBrowser.js'
import { FILMS, type Film } from './films'
import './selected-work.css'

/**
 * The "Selected work" section: nine films as clear CD cases in a row on white.
 *
 *   <SelectedWork />
 *
 * Click, swipe, drag or use the arrow keys to browse. A click on the case in the middle opens the film.
 * The pictures are static files: copy the folder `public/cd` of this package into the site's public folder.
 */
export type SelectedWorkProps = {
  /** URL the folder `cd` is served from. Default '/cd'. */
  assetBase?: string
  /** The films. Default: the nine in films.ts. */
  films?: Film[]
  /** Called on a click on the case in the middle or on the button. Default: opens `href` in a new tab. */
  onOpen?: (film: Film, index: number) => void
  /** Called when another film comes to the middle. */
  onActiveChange?: (index: number) => void
  className?: string
  /** UTR edit: the backdrop, one of the rooms built into cdBrowser.js. Default 'white'. */
  room?: 'white' | 'light' | 'grey' | 'black'
}

export default function SelectedWork({ assetBase = '/cd', films = FILMS, onOpen, onActiveChange, className, room = 'white' }: SelectedWorkProps) {
  const host = useRef<HTMLDivElement>(null)
  const link = useRef<HTMLAnchorElement>(null)
  const cds = useRef<CdBrowser | null>(null)
  const [active, setActive] = useState(0)
  const [state, setState] = useState<'loading' | 'ready' | 'error' | 'unsupported'>('loading')
  const [caption, setCaption] = useState(false)

  // the newest props, readable from the CD browser without starting it again
  const now = useRef({ films, onActiveChange })
  useEffect(() => { now.current = { films, onActiveChange } })

  const base = `${assetBase.replace(/\/+$/, '')}/`
  const keys = films.map((f) => f.key).join(',')

  useEffect(() => {
    const el = host.current
    if (!el) return
    let alive = true
    // a new canvas every time: destroy() gives the graphics memory back, and a canvas cannot be used again after that
    const canvas = document.createElement('canvas')
    canvas.tabIndex = 0
    canvas.setAttribute('role', 'group')
    canvas.setAttribute('aria-label', 'Films on CD. Use the left and right arrow keys, Enter opens the film.')
    el.append(canvas)
    setState('loading'); setCaption(false); setActive(0)
    let b: CdBrowser | null = null
    try {
      b = new CdBrowser(canvas, {
        base,
        items: keys.split(',').map((k) => ({ disc: k, spine: k })),
        onActive: (i) => { if (alive) { setActive(i); now.current.onActiveChange?.(i) } },
        onIntro: (done) => { if (alive) setCaption(done) },
        onOpen: (i) => { if (alive && now.current.films[i]) link.current?.click() },
        onReady: () => { if (alive) setState('ready') },
        onError: () => { if (alive) setState('error') },
      })
      if (b.failed) setState('unsupported')
      else if (room !== 'white') b.room(room)                           // UTR edit
    } catch {
      setState('unsupported')
    }
    cds.current = b
    return () => { alive = false; cds.current = null; b?.destroy(); canvas.remove() }
  }, [base, keys, room])

  const cur = films[active] ?? films[0]
  const cls = `cdw${className ? ` ${className}` : ''}`

  if (state === 'unsupported') {                                       // no WebGL2: a plain list, every film still reachable
    return (
      <section className={`${cls} cdw-plain`} aria-label="Selected work">
        <ul>
          {films.map((f) => (
            <li key={f.key}>
              <span>{f.client}</span>
              {f.href ? <a href={f.href} target="_blank" rel="noopener noreferrer">{f.film}</a> : <b>{f.film}, coming soon</b>}
            </li>
          ))}
        </ul>
      </section>
    )
  }
  return (
    <section className={cls} aria-label="Selected work">
      <div className="cdw-stage" ref={host} />
      {state !== 'ready' && <p className="cdw-load">{state === 'error' ? 'The pictures did not load. Reload the page to try again.' : 'Loading'}</p>}
      <div className={`cdw-cap${caption ? '' : ' is-waiting'}`}>
        <div className="cdw-info" aria-live="polite">
          <p>{cur?.client}</p>
          <h3>{cur?.film}</h3>
        </div>
        <div className="cdw-nav" role="group" aria-label="Browse">
          <button type="button" aria-label="Previous film" onClick={() => cds.current?.step(-1)}>←</button>
          <a
            ref={link}
            href={cur?.href || undefined}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => { if (cur && onOpen) { e.preventDefault(); onOpen(cur, active) } }}
          >
            {cur?.href ? 'Watch the film' : 'Coming soon'}
          </a>
          <button type="button" aria-label="Next film" onClick={() => cds.current?.step(1)}>→</button>
        </div>
      </div>
    </section>
  )
}
