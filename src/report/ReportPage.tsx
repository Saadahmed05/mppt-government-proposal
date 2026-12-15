import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { REPORT_META, SECTIONS, type Block } from './content'
import { Diagram } from './Diagrams'

const PRINT = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('print')

/** Turns bare URLs into links; keeps the rest as text. */
function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g)
  return (
    <>
      {parts.map((p, i) =>
        /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noreferrer" className="link">
            {p}
          </a>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

function Bars({ b }: { b: Extract<Block, { t: 'bars' }> }) {
  const max = Math.max(...b.items.flatMap((i) => i.values))
  return (
    <figure className="bars">
      <figcaption>{b.title}</figcaption>
      <div className="bars-legend">
        {b.series.map((s, i) => (
          <span key={s}>
            <i className={`bar-c${i}`} /> {s}
          </span>
        ))}
      </div>
      {b.items.map((it) => (
        <div key={it.label} className="bars-row">
          <div className="bars-label">{it.label}</div>
          <div className="bars-track">
            {it.values.map((v, i) => (
              <div key={i} className="bars-line">
                <div className={`bars-fill bar-c${i}`} style={{ width: `${(v / max) * 100}%` }} />
                <span className="bars-val">₹{v.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })} Cr</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </figure>
  )
}

function BlockView({ b }: { b: Block }): ReactNode {
  switch (b.t) {
    case 'p':
      return <p>{b.text}</p>
    case 'h3':
      return <h3>{b.text}</h3>
    case 'list':
      return b.ordered ? (
        <ol>
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      ) : (
        <ul>
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      )
    case 'table':
      return (
        <div className="table-wrap">
          {b.caption && <div className="table-cap">{b.caption}</div>}
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  {b.head.map((h, i) => (
                    <th key={i} className={b.numeric?.includes(i) ? 'num' : undefined}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((c, ci) => (
                      <td key={ci} className={[b.numeric?.includes(ci) ? 'num' : '', c.length <= 14 ? 'nw' : ''].join(' ').trim() || undefined} data-label={b.head[ci]}>
                        <Linkify text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.note && <div className="table-note">{b.note}</div>}
        </div>
      )
    case 'callout':
      return (
        <aside className={`callout callout-${b.tone}`}>
          <div className="callout-title">{b.title}</div>
          <p>{b.text}</p>
        </aside>
      )
    case 'figure':
      return (
        <figure className="shot">
          <div className="shot-label">{b.label}</div>
          <img src={b.src} alt={b.alt} width={1600} height={900} loading={PRINT ? 'eager' : 'lazy'} />
          <figcaption>{b.caption}</figcaption>
        </figure>
      )
    case 'diagram':
      return (
        <figure className="diagram">
          <Diagram kind={b.kind} />
          <figcaption>{b.caption}</figcaption>
        </figure>
      )
    case 'kpis':
      return (
        <div className="kpis">
          {b.items.map((k) => (
            <div key={k.label} className="kpi">
              <div className="kpi-tag">{k.tag}</div>
              <div className="kpi-value">{k.value}</div>
              <div className="kpi-label">{k.label}</div>
            </div>
          ))}
        </div>
      )
    case 'bars':
      return <Bars b={b} />
    case 'details':
      return (
        <details className="details" open={PRINT}>
          <summary>{b.summary}</summary>
          {b.blocks.map((x, i) => (
            <BlockView key={i} b={x} />
          ))}
        </details>
      )
  }
}

function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0].id)
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-15% 0px -70% 0px' },
    )
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])
  return active
}

function Toc({ active, onPick }: { active: string; onPick?: (id: string) => void }) {
  return (
    <nav className="toc" aria-label="Table of contents">
      <div className="toc-head">Contents</div>
      <ol>
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className={active === s.id ? 'active' : undefined} onClick={onPick ? (e) => { e.preventDefault(); onPick(s.id) } : undefined}>
              <span className="toc-n">{s.n}</span>
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function ReportPage() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (PRINT) document.body.classList.add('print-mode')
    const openAll = () => document.querySelectorAll('details').forEach((d) => d.setAttribute('open', ''))
    window.addEventListener('beforeprint', openAll)
    const imgs = Array.from(document.images)
    Promise.all(imgs.map((i) => (i.complete ? Promise.resolve() : new Promise((r) => i.addEventListener('load', r, { once: true }))))).then(() =>
      document.body.setAttribute('data-ready', '1'),
    )
    return () => window.removeEventListener('beforeprint', openAll)
  }, [])

  return (
    <div className="report">
      <header className="topbar no-print">
        <a href="#top" className="brand">
          <span className="brand-mark">M</span> MPPT <span className="brand-sub">Government Proposal</span>
        </a>
        <div className="topbar-actions">
          <a className="btn btn-primary" href={REPORT_META.pdfHref} download>
            Download PDF
          </a>
          <button className="btn btn-ghost toc-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            Contents
          </button>
        </div>
      </header>
      {open && (
        <div className="drawer no-print" onClick={() => setOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <Toc
              active={active}
              onPick={(id) => {
                setOpen(false)
                history.replaceState(null, '', `#${id}`)
                requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }))
              }}
            />
          </div>
        </div>
      )}

      <section className="cover" id="top">
        <div className="cover-inner">
          <div className="cover-eyebrow">MPPT · Proposal for discussion</div>
          <h1>{REPORT_META.title}</h1>
          <p className="cover-sub">{REPORT_META.subtitle}</p>
          <div className="cover-grid">
            <div>
              <div className="cover-k">Status</div>
              <div>{REPORT_META.status}</div>
            </div>
            <div>
              <div className="cover-k">Prepared for</div>
              <div>{REPORT_META.prepared}</div>
            </div>
            <div>
              <div className="cover-k">Version</div>
              <div>{REPORT_META.version}</div>
            </div>
          </div>
          <div className="legend">
            <span className="lg lg-off">Official / verified</span>
            <span className="lg lg-sec">Reported / secondary</span>
            <span className="lg lg-est">Estimate / projection</span>
            <span className="lg lg-asm">Assumption</span>
            <span className="lg lg-prop">Proposed term</span>
          </div>
        </div>
      </section>

      <section className="print-toc only-print">
        <h2>Contents</h2>
        <ol>
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>
                <span>
                  {s.n}. {s.title}
                </span>
                <span className="dots" />
                <span className="pg" data-toc-page={s.id} />
              </a>
            </li>
          ))}
        </ol>
      </section>

      <div className="layout">
        <aside className="sidebar no-print">
          <Toc active={active} />
        </aside>
        <main className="content">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="section" data-section={s.n}>
              <div className="section-kicker">
                Section {s.n} · {s.kicker}
              </div>
              <h2>
                <span className="section-n">{s.n}.</span> {s.title}
              </h2>
              {s.blocks.map((b, i) => (
                <BlockView key={i} b={b} />
              ))}
            </section>
          ))}
          <footer className="report-footer no-print">
            <p>
              {REPORT_META.title} · {REPORT_META.version}. Projections are illustrative and not guaranteed. <a href={REPORT_META.pdfHref}>Download the complete PDF</a>.
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}
