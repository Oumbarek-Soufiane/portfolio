import { useEffect, useRef, useState } from 'react';
import { Icon, hasIcon } from './icons.jsx';
import { projects } from './data/projects.js';

/* Browsers only autoplay muted video: a narrated cover starts silent and offers a clear "sound on" button. */
function CoverVideo({ cover }) {
  const [muted, setMuted] = useState(true);
  const ref = useRef(null);
  const soundOn = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    v.play().catch(() => {});
    setMuted(false);
  };
  return (
    <>
      <video ref={ref} src={cover.video} poster={cover.poster} muted={muted} loop playsInline autoPlay controls preload="metadata"
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)} />
      {cover.sound && muted && (
        <button className="sound-on" onClick={soundOn}><Icon name="volume" />Play with sound</button>
      )}
    </>
  );
}

function Fig({ src, title, cap, onZoom }) {
  return (
    <figure className="fig">
      <img src={src} alt={title} loading="lazy" onClick={() => onZoom(src)} />
      <figcaption><b>{title}</b>{cap ? <> — {cap}</> : null}</figcaption>
    </figure>
  );
}

function Block({ b, onZoom }) {
  switch (b.t) {
    case 'p': return <p dangerouslySetInnerHTML={{ __html: b.html }} />;
    case 'h3': return <h3>{b.text}</h3>;
    case 'quote': return <div className="quote">{b.text}</div>;
    case 'cards':
      return (
        <div className={'grid' + (b.cols || 3)}>
          {b.items.map((c, i) => (
            <div className="card" key={i}>
              {c.ic && <div className="ic">{hasIcon(c.ic) ? <Icon name={c.ic} /> : c.ic}</div>}
              <h4>{c.title}</h4>
              <p>{c.text}</p>
              {c.ref && <span className="ref">{c.ref}</span>}
            </div>
          ))}
        </div>
      );
    case 'flow':
      return (
        <div className="flow" style={{ gridTemplateColumns: `repeat(${b.cols || b.items.length}, 1fr)` }}>
          {b.items.map((f, i) => <div key={i}><b>{f.title}</b><span>{f.text}</span></div>)}
        </div>
      );
    case 'swatches':
      return (
        <div className="swatches">
          {b.items.map((s, i) => (
            <div className="sw" key={i}>
              <div className="c" style={{ background: s.hex, color: s.fg }}>{s.label || s.hex}</div>
              <div className="t"><b>{s.title}</b><span>{s.text}</span></div>
            </div>
          ))}
        </div>
      );
    case 'type':
      return (
        <div className="type">
          <div className="aa">Aa</div>
          <div className="scale">
            <span style={{ fontSize: 26, fontWeight: 700, color: 'var(--title)' }}>{b.big}</span>
            <span style={{ fontSize: 16, fontWeight: 500, color: 'var(--title)' }}>{b.mid}</span>
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>{b.note}</span>
          </div>
        </div>
      );
    case 'fig': return <Fig {...b} onZoom={onZoom} />;
    case 'gal':
      return (
        <div className={'gal' + (b.cols === 3 ? ' three' : b.cols === 4 ? ' four' : '')}>
          {b.items.map((g, i) => <Fig key={i} {...g} onZoom={onZoom} />)}
        </div>
      );
    case 'longpage':
      return (
        <div className="longpage">
          {b.items.map((g, i) => (
            <figure className="fig lp" key={i}>
              <div className="lp-view" onClick={() => onZoom(g.src)}><img src={g.src} alt={g.title} loading="lazy" /></div>
              <figcaption><b>{g.title}</b>{g.cap ? <> — {g.cap}</> : null}</figcaption>
            </figure>
          ))}
        </div>
      );
    case 'stage': return <div className="stage"><em>{b.n}</em>{b.text}</div>;
    case 'table':
      return (
        <div className="table-wrap">
          <table>
            <thead><tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    case 'ch': {
      const [la, lb] = b.labels || ['Challenge', 'Solution'];
      return b.items.map((c, i) => (
        <div className="ch" key={i}>
          <div><small>{la}</small><b>{c.a}</b><p>{c.ad}</p></div>
          <div><small>{lb}</small><b>{c.b}</b><p>{c.bd}</p></div>
        </div>
      ));
    }
    case 'kanban': return <div className="kanban">{b.items.map((k) => <span key={k}>{k}</span>)}</div>;
    case 'branches':
      return (
        <div className="branches">
          {b.items.map((r) => (
            <div className="br" key={r.name}>
              <b style={{ background: r.color, color: r.dark ? '#1a1a1a' : '#fff' }}>{r.name}</b>
              <span className="ln" style={{ background: r.color }} />{r.text}
            </div>
          ))}
        </div>
      );
    case 'out': return <div className="out">{b.items.map((o, i) => <div key={i}><b>{o.b}</b><span>{o.s}</span></div>)}</div>;
    case 'sitemap':
      return (
        <div className="sitemap">
          <div className="sm-root">{b.root}</div>
          <div className="sm-branches">
            {b.children.map((c) => (
              <div className="sm-col" key={c.label}>
                <div className={'sm-node' + (c.accent ? ' acc' : '')}>{c.label}</div>
                {c.children && (
                  <ul>{c.children.map((x) => <li key={x}>{x}</li>)}</ul>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    case 'userflow':
      return (
        <div className="uflow">
          {b.title && <div className="uf-title">{b.title}</div>}
          <div className="uf-steps">
            {b.steps.map((st, i) => (
              <div className="uf-item" key={i}>
                <div className={'uf-step ' + (st.type || 'screen')}>{st.label}</div>
                {i < b.steps.length - 1 && <span className="uf-arrow">→</span>}
              </div>
            ))}
          </div>
          {b.legend && (
            <div className="uf-legend">
              <span><i className="start" />Start / end</span><span><i className="screen" />Screen</span>
              <span><i className="action" />Action</span><span><i className="decision" />Decision</span>
            </div>
          )}
        </div>
      );
    case 'screenflow':
      return (
        <div className="sflow">
          {b.title && <div className="uf-title">{b.title}</div>}
          <div className="sf-track">
            {b.items.map((it, i) => (
              <div className="sf-item" key={i}>
                <figure className="sf-card" onClick={() => onZoom(it.src)}>
                  <img src={it.src} alt={it.title} loading="lazy" />
                  <figcaption><em>{String(i + 1).padStart(2, '0')}</em>{it.title}</figcaption>
                </figure>
                {i < b.items.length - 1 && <span className="sf-arrow">→</span>}
              </div>
            ))}
          </div>
        </div>
      );
    case 'stats':
      return (
        <div className="stats4">
          {b.items.map((st, i) => (
            <div key={i}><b>{st.b}</b><span>{st.s}</span><a href={st.href} target="_blank" rel="noopener">{st.src} ↗</a></div>
          ))}
        </div>
      );
    case 'personas':
      return (
        <div className="personas">
          {b.items.map((pp) => (
            <div className="persona" key={pp.name}>
              <div className="pp-head">
                <div className="pp-av">{pp.name[0]}</div>
                <div><b>{pp.name}, {pp.age}</b><span>{pp.role}</span></div>
              </div>
              <p className="pp-q">“{pp.quote}”</p>
              <div className="pp-cols">
                <div><small>Goals</small><ul>{pp.goals.map((g) => <li key={g}>{g}</li>)}</ul></div>
                <div><small>Frustrations</small><ul>{pp.pains.map((g) => <li key={g}>{g}</li>)}</ul></div>
              </div>
              <div className="pp-help"><small>How SafeSurf helps</small>{pp.help}</div>
              <div className="pp-ev"><small>Based on</small>{pp.evidence}</div>
            </div>
          ))}
        </div>
      );
    case 'sources':
      return (
        <div className="sources">
          <small>Sources</small>
          <ol>{b.items.map((it) => <li key={it.href}><a href={it.href} target="_blank" rel="noopener">{it.title}</a> — {it.pub}</li>)}</ol>
        </div>
      );
    case 'chips': return <div className="chips">{b.items.map((c) => <span key={c}>{c}</span>)}</div>;
    default: return null;
  }
}

export default function CaseStudy({ p, go, onZoom, focus }) {
  const [active, setActive] = useState(p.chapters[0].id);
  const idx = projects.findIndex((x) => x.id === p.id);
  const next = projects[(idx + 1) % projects.length];

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.dataset.ch)),
      { rootMargin: '-30% 0px -60% 0px' }
    );
    document.querySelectorAll('[data-ch]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [p.id]);

  const jump = (id) => document.querySelector(`[data-ch="${id}"]`)?.scrollIntoView({ behavior: 'smooth' });

  // Opened from a Works filter (#walkhadmaa/ai): go straight to that part of the case study.
  useEffect(() => {
    const first = focus && p.parts?.[focus] && p.chapters.find((c) => c.part === focus);
    if (!first) return;
    const t = setTimeout(() => document.querySelector(`[data-ch="${first.id}"]`)?.scrollIntoView?.({ behavior: 'smooth' }), 350);
    return () => clearTimeout(t);
  }, [p, focus]);

  // A part starts where a chapter's part differs from the previous one.
  const partStart = (i) => {
    const c = p.chapters[i];
    return p.parts && c.part && p.parts[c.part] && (i === 0 || p.chapters[i - 1].part !== c.part) ? p.parts[c.part] : null;
  };
  const partNo = (key) => Object.keys(p.parts || {}).indexOf(key) + 1;

  return (
    <div className="page cs">
      <div className="cs-hero">
        <div className="wrap">
          <button className="back" onClick={() => go('works')}><Icon name="back" />Back to works</button>
          <span className="kicker">{p.kicker}</span>
          <h1>{p.h1.map((part, i) => (i % 2 ? <span className="ac" key={i}>{part}</span> : part))}</h1>
          <p className="lead" dangerouslySetInnerHTML={{ __html: p.lead }} />
          <div className="meta">{p.meta.map(([k, v]) => <div key={k}><small>{k}</small>{v.startsWith('<a ') ? <b dangerouslySetInnerHTML={{ __html: v }} /> : <b>{v}</b>}</div>)}</div>
          {p.video && <a className="btn ghost yt-link" href={p.video} target="_blank" rel="noopener">Watch the demo on YouTube <Icon name="arrow" /></a>}
          <div className={'cover' + (p.cover.portrait ? ' portrait' : '')}>
            {p.cover.youtube
              ? <iframe className="yt" src={`https://www.youtube-nocookie.com/embed/${p.cover.youtube}?rel=0`} title={`${p.title} — demo video`} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen />
              : p.cover.video
              ? <CoverVideo cover={p.cover} />
              : <img src={p.cover.img} alt={p.title} onClick={() => onZoom(p.cover.img)} />}
          </div>
        </div>
      </div>
      <div className="wrap cs-body">
        <aside className="toc">
          {p.chapters.map((c, i) => {
            const part = partStart(i);
            return (
              <div key={c.id} className="toc-i">
                {part && <span className="toc-part">Part {partNo(c.part)} · {part.label}</span>}
                <button className={active === c.id ? 'on' : ''} onClick={() => jump(c.id)}>
                  {String(i + 1).padStart(2, '0')} · {c.label}
                </button>
              </div>
            );
          })}
        </aside>
        <div>
          {p.chapters.map((c, i) => (
            <div className="chap" key={c.id} data-ch={c.id}>
              {partStart(i) && (
                <div className="part-banner">
                  <small>Part {partNo(c.part)}</small>
                  <b>{partStart(i).label}</b>
                  <p>{partStart(i).intro}</p>
                </div>
              )}
              <span className="num">{String(i + 1).padStart(2, '0')} — {c.label.toUpperCase()}</span>
              <h2>{c.title}</h2>
              {c.blocks.map((b, j) => <Block key={j} b={b} onZoom={onZoom} />)}
            </div>
          ))}
          <div className="next">
            <div><small>Next case study</small><h3>{next.title} — {next.card}</h3></div>
            <button className="btn or" onClick={() => go(next.id)}>Read next <Icon name="arrow" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
