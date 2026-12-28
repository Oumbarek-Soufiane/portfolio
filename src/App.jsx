import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Icon } from './icons.jsx';
import { projects, byId } from './data/projects.js';
import CaseStudy from './CaseStudy.jsx';
import Logo from './Logo.jsx';

const NAV = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'],
  ['works', 'Works'], ['qualification', 'Qualification'], ['contact', 'Contact'],
];
const EMAIL = 'soufiane.oumbarek.officiel@gmail.com';

/* ---------- tiny hash router (#about, #works, #safesurf …) ---------- */
function useHashRoute() {
  const read = () => location.hash.replace('#', '') || 'home';
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0); };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}
const go = (r) => { location.hash = r; };

/* true on phones: used to lead the Works grid with the mobile app case study */
const MOBILE_Q = '(max-width: 640px)';
function useIsMobile() {
  const get = () => typeof matchMedia === 'function' && matchMedia(MOBILE_Q).matches;
  const [m, setM] = useState(get);
  useEffect(() => {
    if (typeof matchMedia !== 'function') return;
    const mq = matchMedia(MOBILE_Q);
    const on = () => setM(mq.matches);
    mq.addEventListener ? mq.addEventListener('change', on) : mq.addListener(on);
    return () => (mq.removeEventListener ? mq.removeEventListener('change', on) : mq.removeListener(on));
  }, []);
  return m;
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { const s = localStorage.getItem('theme'); if (s) return s; } catch { /* storage or clipboard unavailable */ }
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* storage or clipboard unavailable */ }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

function Title({ h, s }) {
  return <div className="stitle"><h2>{h}</h2><span>{s}</span></div>;
}

/* ================================ PAGES ================================ */
function Home() {
  return (
    <section className="page" id="home">
      <div className="wrap">
        <div className="hero">
          <div className="social">
            <a href="https://github.com/Oumbarek-Soufiane" target="_blank" rel="noopener" aria-label="GitHub"><Icon name="github" /></a>
            <a href="https://www.linkedin.com/in/oumbarek-soufiane/" target="_blank" rel="noopener" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href="#contact" aria-label="Email"><Icon name="mail" /></a>
            <a href="#contact" aria-label="WhatsApp"><Icon name="chat" /></a>
          </div>
          <div>
            <h1>Soufiane <span className="hl">Oumbarek</span></h1>
            <div className="role">Junior Software Engineer &amp; UX/UI Designer</div>
            <p>Final-year student looking for a 6-month end-of-studies internship (PFE). As a software engineer I build full-stack web apps, real-time desktop apps and AI services — Java &amp; Spring Boot, Node.js, React, Vue and Angular, tested and shipped through CI. As a UX/UI designer I design them first in Figma, so what I design is what I ship.</p>
            <div className="cta">
              <a href="#contact" className="btn">Say Hello <Icon name="send" /></a>
              <a href="#works" className="btn ghost">View my work</a>
            </div>
          </div>
          <div className="blob-wrap"><div className="blob"><img src="assets/portrait.jpg" alt="Soufiane Oumbarek" /></div></div>
        </div>
        <div className="hstats">
          <div><b>{WORK_ORDER.length}</b><span>Case studies</span></div>
          <div><b>Live</b><span>9th Rabat Int’l Marathon</span></div>
          <div><b>DeepMind</b><span>Hackathon presenter</span></div>
          <div><b>Google</b><span>UX Design Certificate</span></div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="page" id="about">
      <div className="wrap">
        <Title h="About Me" s="My introduction" />
        <div className="about">
          <div className="about-img"><img src="assets/portrait.jpg" alt="Portrait" /></div>
          <div>
            <div className="boxes">
              <div className="box"><Icon name="award" /><h3>Experience</h3><span>4 internships</span></div>
              <div className="box"><Icon name="case" /><h3>Completed</h3><span>10+ projects</span></div>
              <div className="box"><Icon name="head" /><h3>Languages</h3><span>AR · FR · EN</span></div>
            </div>
            <p>I’m a final-year student and junior Software Engineer &amp; UX/UI Designer. On the engineering side I build full-stack and real-time applications with Java &amp; Spring Boot, Node.js, React, Vue and Angular, PostgreSQL, Redis and Docker — with automated tests (JUnit, Jest, pytest) and CI pipelines on every push. On the design side I work in Figma with modern design systems, then build what I design myself.</p>
            <p>My recent work: the RaceTimer Scoreboard desktop app (Electron, Vue.js, Node.js, UDP) went live at the 9th Rabat International Marathon, and I rebuilt SafeSurf’s back end as an AI moderation service (FastAPI, ONNX models, Redis cache, micro-batching) benchmarked in CI. I’m completing my Bac+5 National Diploma of Art &amp; Design (DENSAD) at ENSAD Mohammedia, hold the Google UX Design Professional Certificate, and I’m looking for a 6-month end-of-studies internship (PFE) in software engineering or product design.</p>
            <div className="cta" style={{ marginTop: 10 }}>
              <a href="#works" className="btn">See case studies <Icon name="arrow" /></a>
              <a href="#contact" className="btn or">Get in touch <Icon name="arrow" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const SKILLS = {
  'UX/UI Design': [['Fg', 'Figma', 'Wireframes · UI kits · prototypes'], ['Ai', 'Adobe Collection', 'Visual & multimedia design'], ['DS', 'Design Systems', 'Tokens · reusable components'], ['UX', 'UX Foundations', 'Gestalt · Fitts · Nielsen'], ['A11', 'Accessibility', 'WCAG 2.1 contrast & legibility'], ['G', 'Google UX Certificate', 'Professional certificate']],
  Frontend: [['Re', 'React.js', 'SPAs · Three.js scenes'], ['Nx', 'Next.js', 'Hybrid React apps'], ['Vu', 'Vue.js', 'Vite · component systems'], ['Ng', 'Angular', 'Signals · RxJS · i18n'], ['El', 'Electron', 'Cross-platform desktop apps'], ['JS', 'JavaScript / TypeScript', 'Core languages of the web']],
  Backend: [['No', 'Node.js', 'Express · Socket.io · SSE · UDP'], ['Sb', 'Spring Boot', 'Java 21 · Security · JPA'], ['Pg', 'PostgreSQL · MongoDB', 'Relational & document data'], ['Php', 'Laravel · PHP', 'Server-side web'], ['Py', 'Python', 'Scripting · ML'], ['C++', 'C · C++ · C# · Java', 'Systems & OOP']],
  'DevOps & AI': [['Git', 'Git & GitHub', 'GitFlow branching'], ['Dk', 'Docker', 'Docker Compose deployments'], ['K8', 'Kubernetes', 'Container orchestration'], ['Aws', 'AWS', 'Cloud services'], ['DL', 'Multimodal Deep Learning', 'GPT · Colab · Kaggle · Jupyter'], ['Rb', 'Robotics & Arduino', 'Embedded C++']],
  'Testing & CI': [['Ju', 'JUnit 5 · Mockito', 'Spring Boot unit tests'], ['Je', 'Jest · Supertest', 'Node.js API tests'], ['RTL', 'Testing Library', 'React & UI behaviour'], ['Py', 'pytest', 'Python & FastAPI'], ['Ka', 'Jasmine · Karma', 'Angular unit tests'], ['CI', 'GitHub Actions', 'Tests on every push']],
};
function Skills() {
  const [tab, setTab] = useState('UX/UI Design');
  return (
    <section className="page" id="skills">
      <div className="wrap">
        <Title h="Skills" s="My technical level" />
        <div className="sk-tabs">
          {Object.keys(SKILLS).map((k) => <button key={k} className={'pill' + (tab === k ? ' on' : '')} onClick={() => setTab(k)}>{k}</button>)}
        </div>
        <div className="sk-panel on" key={tab}>
          {SKILLS[tab].map(([i, b, s]) => <div className="sk" key={b}><i>{i}</i><div><b>{b}</b><span>{s}</span></div></div>)}
        </div>
      </div>
    </section>
  );
}

const FILTERS = [['all', 'All'], ['full', 'Full-stack'], ['ux', 'UX/UI design'], ['ai', 'AI'], ['design', 'Graphic & motion']];
const WORK_ORDER = ['racetimer', 'walkhadmaa', 'safesurf', 'goldenhour', 'fashionflow', 'gst', 'googlemotion', 'brainstrada', 'notaflow'];
const WORK_META = {
  racetimer: { kind: 'Desktop app · FinishLynx', ctx: 'Internship · 2026' },
  walkhadmaa: { kind: 'Mobile app · Flutter · AI', ctx: 'Academic project · 2026' },
  safesurf: { kind: 'AI · Chrome extension', ctx: 'Hackathon · 2026' },
  goldenhour: { kind: 'AI agents · Healthcare', ctx: 'Devpost hackathon · 2026' },
  fashionflow: { kind: 'Full-stack · E-commerce', ctx: 'Project · 2026' },
  gst: { kind: 'Branding · Logo', ctx: 'Graphic design' },
  googlemotion: { kind: 'Motion design · After Effects', ctx: 'Personal study' },
  brainstrada: { kind: 'UX/UI · E-learning', ctx: 'Redesign · design system' },
  notaflow: { kind: 'UX/UI · Social music · AI', ctx: 'Final class project · Figma' },
};
// On phones, visitors see the mobile app first.
const MOBILE_FIRST = 'walkhadmaa';
function Works() {
  const [f, setF] = useState('all');
  const mobile = useIsMobile();
  const order = mobile ? [MOBILE_FIRST, ...WORK_ORDER.filter((id) => id !== MOBILE_FIRST)] : WORK_ORDER;
  const ordered = order.map((id) => byId[id]).filter(Boolean);
  const list = ordered.filter((p) => f === 'all' || p.cats.includes(f));
  return (
    <section className="page" id="works">
      <div className="wrap">
        <Title h="Works" s="What I realise — open any project for the full case study" />
        <div className="filters">
          {FILTERS.map(([k, l]) => {
            const n = k === 'all' ? ordered.length : ordered.filter((p) => p.cats.includes(k)).length;
            return <button key={k} className={'pill' + (f === k ? ' on' : '')} onClick={() => setF(k)}>{l} <small className="cnt">{n}</small></button>;
          })}
        </div>
        <div className="works" key={f}>
          {list.map((p, i) => {
            const m = WORK_META[p.id] || {};
            return (
              <a href={'#' + p.id + (f !== 'all' && p.parts?.[f] ? '/' + f : '')} className="work" key={p.id} style={{ animationDelay: i * 60 + 'ms' }}>
                <div className="thumb">
                  {p.thumb.video
                    ? <video src={p.thumb.video} poster={p.thumb.poster} muted loop playsInline autoPlay preload="metadata" />
                    : <img src={p.thumb.img} alt={p.title} loading="lazy" />}
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="work-b">
                  <span className="kind">{m.kind}</span>
                  <h3>{p.title}</h3>
                  <p className="sub">{p.card}</p>
                  <p className="sum">{p.summary}</p>
                  <div className="work-f">
                    <span className="ctx">{m.ctx}</span>
                    <span className="go">Case study <Icon name="arrow" /></span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const EDU = [
  ['DENSAD Diploma', 'ENSAD Mohammedia', '2024 — 2027', true],
  ['Software & Web Development', 'ENS Tétouan', '2023 — 2024'],
  ['BTS Diploma', 'Multimedia & Web Conception', '2021 — 2023'],
];
const EXP = [
  ['Software Engineering Intern', 'Racetimer Morocco', 'Apr 2026 — Jun 2026', ['Electron · Vue.js · Node.js timing & broadcast app', 'UDP FinishLynx parsing + SSE live scoreboards', 'Deployed at the 9th Rabat International Marathon'], 'racetimer'],
  ['Full-Stack Engineer & UI/UX Designer', 'FashionFlow — engineering project', 'Feb 2026 — Mar 2026', ['Video-first Angular storefront with Signals & JWT', 'Spring Boot + PostgreSQL, 200 MB video uploads'], 'fashionflow'],
  ['Software Engineer', 'SafeSurf — engineering project', 'Jan 2026 — Feb 2026', ['Real-time harmful image detection extension', 'Presented at the Google DeepMind Hackathon'], 'safesurf'],
  ['UX/UI Designer & Front-End Developer', 'AMTIC — Link Pro', 'Jun 2025', ['Figma UI & landing-page concepts', 'React.js + Three.js landing with 3D device models']],
  ['UX/UI Designer & Web Developer', 'El Karama Boussaid School', 'Feb 2025 — Apr 2025', ['Figma UI/UX for a private primary & middle school site', 'React.js front end · Laravel back end, built as a team']],
  ['Full-Stack Developer Intern', 'Trésorerie Générale du Royaume', 'May 2023 — Jun 2023', ['Real-time staff chat & secure file sharing (Socket.io)', 'React + Tailwind · JWT roles · MongoDB · Docker on-premises']],
];
function Qualification() {
  const [tab, setTab] = useState('edu');
  return (
    <section className="page" id="qualification">
      <div className="wrap">
        <Title h="Qualification" s="My personal journey" />
        <div className="q-tabs">
          <button className={'q-tab' + (tab === 'edu' ? ' on' : '')} onClick={() => setTab('edu')}><Icon name="cap" />Education</button>
          <button className={'q-tab' + (tab === 'exp' ? ' on' : '')} onClick={() => setTab('exp')}><Icon name="case" />Experience</button>
        </div>
        {tab === 'edu' ? (
          <div className="q-panel on" key="edu">
            <div className="tl">
              {EDU.map(([h, o, d, now]) => (
                <div className="ti" key={h}><div className="c"><h3>{h}{now && <span className="now">Current</span>}</h3><div className="org">{o}</div><span className="d">{d}</span></div></div>
              ))}
            </div>
            <div className="awards">
              <div className="award"><i><Icon name="award" /></i><div><b>Google UX Design Professional Certificate</b><span>Google</span></div></div>
              <div className="award"><i><Icon name="users" /></i><div><b>Google for Developers Member</b><span>2024</span></div></div>
            </div>
          </div>
        ) : (
          <div className="q-panel on" key="exp">
            <div className="tl">
              {EXP.map(([h, o, d, li, link]) => (
                <div className="ti" key={h}><div className="c"><h3>{h}</h3><div className="org">{o}</div><span className="d">{d}</span>
                  <ul>{li.map((l) => <li key={l}>{l}</li>)}</ul>
                  {link && <a className="tl-link" href={'#' + link}>View case study →</a>}
                </div></div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Contact() {
  const [note, setNote] = useState(null);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const form = e.target;
    const d = Object.fromEntries(new FormData(form));
    if (!d.name || !d.email || !d.message) return setNote({ err: 'Please fill in your name, email and project.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return setNote({ err: 'Please enter a valid email address.' });
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent('Project — ' + d.name)}&body=${encodeURIComponent(d.message + '\n\n— ' + d.name + '\n' + d.email)}`;
    setSending(true);
    emailjs.sendForm('service_dlp03ej', 'template_vw8x9ee', form, 'VP3F5AB8GHDS_KyGglBMW')
      .then(() => { setNote({ ok: true }); form.reset(); })
      .catch(() => setNote({ href: mailto, failed: true }))
      .finally(() => setSending(false));
  };
  const copy = async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* storage or clipboard unavailable */ } };
  return (
    <section className="page" id="contact">
      <div className="wrap">
        <Title h="Contact" s="Get in touch" />
        <div className="contact">
          <div>
            <h3>Talk to me</h3>
            <div className="ccards">
              <div className="ccard"><Icon name="mail" /><b>Email</b><span className="v">{EMAIL}</span><button onClick={copy}>{copied ? 'Copied ✓' : 'Copy email →'}</button></div>
              <div className="ccard"><Icon name="chat" /><b>WhatsApp / Phone</b><span className="v">+212 652 608 908</span><a className="w" href="https://wa.me/212652608908" target="_blank" rel="noopener">Write me →</a></div>
              <div className="ccard"><Icon name="github" /><b>GitHub</b><span className="v">github.com/Oumbarek-Soufiane</span><a className="w" href="https://github.com/Oumbarek-Soufiane" target="_blank" rel="noopener">View profile →</a></div>
              <div className="ccard"><Icon name="linkedin" /><b>LinkedIn</b><span className="v">linkedin.com/in/oumbarek-soufiane</span><a className="w" href="https://www.linkedin.com/in/oumbarek-soufiane/" target="_blank" rel="noopener">Connect →</a></div>
            </div>
          </div>
          <div>
            <h3>Write me your project</h3>
            <form onSubmit={submit} noValidate>
              <div className="f"><label>Name</label><input name="name" placeholder="Insert your name" /></div>
              <div className="f"><label>Email</label><input name="email" type="email" placeholder="Insert your email" /></div>
              <div className="f"><label>Project</label><textarea name="message" placeholder="Tell me about the role or project" /></div>
              <button className="btn" type="submit" disabled={sending} style={{ justifySelf: 'start' }}>{sending ? 'Sending…' : 'Send Message'} <Icon name="send" /></button>
              {note && (
                <div className="note show">
                  {note.err || (note.ok
                    ? <>Thank you! Your message has been sent — I’ll get back to you soon.</>
                    : <>The message couldn’t be sent right now. <a href={note.href}>Open it in your email app →</a><br />Or write to <b>{EMAIL}</b>.</>)}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

const PAGES = { home: Home, about: About, skills: Skills, works: Works, qualification: Qualification, contact: Contact };

/* ================================ APP ================================ */
/* Deterrents against casual copying: no right-click, drag, select, save, print or view-source shortcuts.
   Form fields keep working so visitors can still write to me. */
function useCopyProtection() {
  useEffect(() => {
    const editable = (el) => el && el.closest && el.closest('input, textarea, [contenteditable="true"]');
    const block = (e) => { if (!editable(e.target)) e.preventDefault(); };
    const keys = (e) => {
      const k = (e.key || '').toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const devtools = k === 'f12' || (mod && e.shiftKey && ['i', 'j', 'c'].includes(k));
      const save = mod && ['s', 'u', 'p'].includes(k);
      const copy = mod && ['c', 'x', 'a'].includes(k) && !editable(e.target);
      if (devtools || save || copy) e.preventDefault();
    };
    document.addEventListener('contextmenu', block);
    document.addEventListener('copy', block);
    document.addEventListener('cut', block);
    document.addEventListener('dragstart', block);
    document.addEventListener('selectstart', block);
    document.addEventListener('keydown', keys);

    // Screenshot deterrent: hide the work (blur + watermark) whenever a capture is likely.
    const root = document.documentElement;
    let timer;
    const shield = (ms) => {
      root.classList.add('shield');
      clearTimeout(timer);
      if (ms) timer = setTimeout(() => root.classList.remove('shield'), ms);
    };
    const unshield = () => { clearTimeout(timer); root.classList.remove('shield'); };
    const notice = '© Soufiane Oumbarek — screenshots of this portfolio are not permitted.';
    const shot = (e) => {
      const k = e.key || '';
      if (k === 'PrintScreen') {
        shield(2500);
        try { navigator.clipboard && navigator.clipboard.writeText(notice).catch(() => {}); } catch (_) {}
      } else if ((e.metaKey || k === 'Meta' || k === 'OS') && e.shiftKey) {
        shield(); // Cmd+Shift (macOS) / Win+Shift+S (Windows snipping)
      }
    };
    const shotUp = (e) => {
      if (e.key === 'PrintScreen') { shot(e); return; }
      if (!e.metaKey || !e.shiftKey) setTimeout(unshield, 1200);
    };
    const vis = () => (document.hidden ? shield() : setTimeout(unshield, 300));
    // Clicking into an embedded player (YouTube iframe) also fires window blur: don't hide the page then.
    const blurWin = () => setTimeout(() => {
      if (document.activeElement && document.activeElement.tagName === 'IFRAME') return;
      shield();
    }, 0);
    const focusWin = () => setTimeout(unshield, 300);
    document.addEventListener('keydown', shot, true);
    document.addEventListener('keyup', shotUp, true);
    document.addEventListener('visibilitychange', vis);
    window.addEventListener('blur', blurWin);
    window.addEventListener('focus', focusWin);
    return () => {
      ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'].forEach((t) => document.removeEventListener(t, block));
      document.removeEventListener('keydown', keys);
      document.removeEventListener('keydown', shot, true);
      document.removeEventListener('keyup', shotUp, true);
      document.removeEventListener('visibilitychange', vis);
      window.removeEventListener('blur', blurWin);
      window.removeEventListener('focus', focusWin);
      clearTimeout(timer);
    };
  }, []);
}

export default function App() {
  useCopyProtection();
  const route = useHashRoute();
  const [, toggle] = useTheme();
  const [menu, setMenu] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [showUp, setShowUp] = useState(false);

  useEffect(() => {
    const on = () => { setScrolled(scrollY > 10); setShowUp(scrollY > 700); };
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setMenu(false); }, [route]);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setZoom(null);
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);

  const [base, sub] = route.split('/');
  const project = byId[base];
  const Page = PAGES[route] || Home;
  const activeNav = project ? 'works' : (PAGES[route] ? route : 'home');

  return (
    <>
      <header className={scrolled ? 'scrolled' : ''}>
        <nav className="wrap">
          <a href="#home" className="logo" aria-label="Soufiane — home"><Logo height={42} /></a>
          <ul className="links">
            {NAV.map(([k, l]) => <li key={k}><a href={'#' + k} className={activeNav === k ? 'active' : ''}>{l}</a></li>)}
          </ul>
          <div className="nav-r">
            <button className="ibtn" onClick={toggle} aria-label="Toggle dark mode">
              <span className="moon"><Icon name="moon" /></span><span className="sun"><Icon name="sun" /></span>
            </button>
            <button className="ibtn menu-btn" onClick={() => setMenu((m) => !m)} aria-label="Menu"><Icon name="menu" /></button>
          </div>
        </nav>
        <div className={'mmenu' + (menu ? ' open' : '')}>
          {NAV.map(([k, l]) => <a key={k} href={'#' + k} className={activeNav === k ? 'active' : ''}>{l}</a>)}
        </div>
      </header>

      <main key={route} className="route">
        {project ? <CaseStudy p={project} go={go} onZoom={setZoom} focus={sub} />
          : route === 'home' || !PAGES[route]
            ? <div className="stack">{Object.values(PAGES).map((P, i) => <P key={i} />)}</div>
            : <Page />}
      </main>

      <footer>
        <div className="wrap">
          <div className="ft">
            <div><span className="logo"><Logo height={52} /></span></div>
            <ul>{NAV.slice(1).map(([k, l]) => <li key={k}><a href={'#' + k}>{l}</a></li>)}</ul>
          </div>
          <p className="copy">© 2026 Soufiane Oumbarek. All rights reserved.</p>
        </div>
      </footer>

      <button className={'up' + (showUp ? ' show' : '')} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><Icon name="up" /></button>
      <div className={'lb' + (zoom ? ' on' : '')} onClick={() => setZoom(null)}>{zoom && <img src={zoom} alt="" onLoad={(e) => e.currentTarget.classList.toggle('tall', e.currentTarget.naturalHeight > e.currentTarget.naturalWidth * 1.6)} />}</div>
    </>
  );
}
