// All portfolio projects and their case-study content.
// Each chapter is a list of typed blocks rendered by <CaseStudy />.

const A = (f) => `assets/${f}`;

export const projects = [
  /* ============================ RACETIMER ============================ */
  {
    id: 'racetimer',
    title: 'RaceTimer Scoreboard',
    card: 'Real-time sports timing & broadcast desktop app',
    summary: 'Athletes captured by the FinishLynx photo-finish camera stream over UDP to up to five live screens. Designed and built for Racetimer Morocco, deployed at the 9th Rabat International Marathon.',
    tag: 'Desktop · UX/UI · Full-stack',
    cats: ['full', 'ux'],
    featured: true,
    thumb: { img: A('rt-text.jpg') },
    kicker: 'Case study · Internship · Racetimer Morocco',
    h1: ['RaceTimer Scoreboard — FinishLynx results on screen ', 'in real time'],
    lead: 'Design and development of an interactive desktop application <strong>connected to FinishLynx</strong>: athletes captured by the FinishLynx photo-finish camera are received over UDP, and the app pushes startlists, running clocks and results to up to five screens for organisers, officials and spectators — deployed live at the 9th Rabat International Marathon.',
    meta: [
      ['Role', 'UX/UI Designer & Software Engineer (intern) · Apr — Jun 2026'],
      ['Integration', 'FinishLynx photo-finish → UDP → app → screens'],
      ['Stack', 'Electron · Vue.js + Vite · Node.js · UDP · SSE'],
      ['Outcome', 'Live at the 9th Rabat International Marathon'],
    ],
    cover: { video: A('racetimer-demo.mp4'), poster: A('rt-live-40.jpg') },
    chapters: [
      {
        id: 'context', label: 'Context & research',
        title: 'Sports timing is about trust, and trust needs fast results.',
        blocks: [
          { t: 'p', html: '<strong>Sports timing</strong> is the set of methods and technologies used to measure, record and validate athletes’ times during a competition. My research started from one observation: showing startlists and results quickly and in real time is the backbone of a successful event.' },
          { t: 'cards', cols: 3, items: [
            { ic: 'eye', title: 'Transparency', text: 'Results visible to everyone, the moment they exist.' },
            { ic: 'users', title: 'Audience engagement', text: 'Spectators follow the race as it happens, not after it.' },
            { ic: 'clock', title: 'Informed decisions', text: 'Officials, athletes and coaches act in the moment, with less waiting stress.' },
          ]},
          { t: 'h3', text: 'The client — Racetimer Morocco' },
          { t: 'p', html: 'Racetimer Morocco organises, times and manages major sporting events across Morocco. It supplies RFID chip systems, race bibs and live rankings for athletes, and needed a modern, flexible way to put that data on screens.' },
        ],
      },
      {
        id: 'problem', label: 'Problem statement',
        title: 'The data is fast. The display isn’t.',
        blocks: [
          { t: 'cards', cols: 2, items: [
            { ic: '1', title: 'Timing software generates data quickly', text: 'FinishLynx produces results almost instantly at the finish line.' },
            { ic: '2', title: 'Result display is not modern or flexible', text: 'Existing boards look dated and can’t easily adapt to new layouts.' },
            { ic: '3', title: 'Display boards are hard to customise', text: 'Changing a design for an event means technical work, not a few clicks.' },
            { ic: '4', title: 'Operators need a simple interface', text: 'The people running the screens work under pressure and need clarity.' },
          ]},
          { t: 'quote', text: '“How do we design an interactive application that broadcasts sports results efficiently in real time, while guaranteeing a smooth user experience and a scalable architecture?”' },
        ],
      },
      {
        id: 'challenge', label: 'Challenge & solution',
        title: 'From raw timing data to a show for the crowd.',
        blocks: [
          { t: 'ch', items: [
            { a: 'Fast data, rigid displays', ad: 'FinishLynx produces results in moments, but existing boards look dated and every layout change needs technical work.', b: 'A visual template editor', bd: 'Operators design clocks, startlists and records on a canvas — text, shapes, images, grid and snapping — and save them as reusable templates.' },
            { a: 'Operators work under pressure', ad: 'On race day there is no time for complex menus: one wrong click and the crowd sees the wrong screen.', b: 'A 3-step routine and one-click LIVE', bd: 'Connect once in Settings, load a template, press LIVE. Auto-sync pushes every change instantly, and CLEAR empties a screen.' },
            { a: 'Many audiences, many screens', ad: 'Officials, athletes and spectators need different information at the same moment.', b: 'Five independent outputs', bd: 'Each of the five screens shows its own content, and any browser on the network can open a screen by its address.' },
          ]},
        ],
      },
      {
        id: 'requirements', label: 'Requirements',
        title: 'Three levels: the operator, the stadium system, the code.',
        blocks: [
          { t: 'p', html: 'The requirements behind the product, at three levels: what <strong>users</strong> need, what the whole <strong>system</strong> must do across devices, network and services, and the <strong>software</strong> rules precise enough to build and test against.' },
          { t: 'h3', text: 'User requirements (URS) — what people need' },
          { t: 'table', head: ['ID', 'As a…', 'I need to…'], rows: [
            ['UR-1', 'Display operator', 'connect the app to FinishLynx once, before the event, and know the connection worked'],
            ['UR-2', 'Display operator', 'design clocks, startlists and records visually, save them and reuse them on race day'],
            ['UR-3', 'Display operator', 'send content to a chosen screen with one click (LIVE) and clear it just as fast'],
            ['UR-4', 'Spectator', 'see the running clock, startlists and results on the big screens as the race happens'],
            ['UR-5', 'Event organiser', 'show different information to officials, athletes and spectators at the same time'],
          ]},
          { t: 'h3', text: 'System requirements (SyRS) — what the whole system must do' },
          { t: 'table', head: ['ID', 'Requirement'], rows: [
            ['SyR-1', 'Receive timing data from the FinishLynx photo-finish system over UDP on a configurable IP and port.'],
            ['SyR-2', 'Run as a Windows desktop application (Electron) on the timing computer, with no internet connection required.'],
            ['SyR-3', 'Drive up to five independent output screens; any browser on the local network can open a screen by its address.'],
            ['SyR-4', 'Push clock and result updates to every open screen in real time over the local network.'],
            ['SyR-5', 'Ship as an installable build with obfuscated JavaScript, developed with GitFlow.'],
          ]},
          { t: 'h3', text: 'Software requirements (SRS) — what the code must do' },
          { t: 'table', head: ['ID', 'Type', 'Requirement'], rows: [
            ['SR-1', 'Functional', 'Parse FinishLynx LayoutDraw packets in both start-list and results layouts; clear the board when Clear=1 is received.'],
            ['SR-2', 'Functional', 'Show names as initial + surname, detect sprint and marathon times, and show no time for DNF, DNS, DQ and FS.'],
            ['SR-3', 'Functional', 'Identify athletes by bib so results update the start-list entry instead of duplicating it; reset the list when the category changes.'],
            ['SR-4', 'Functional', 'Stream the running clock to the operator window and to every screen through Server-Sent Events.'],
            ['SR-5', 'Functional', 'Expose the live board as JSON (/api/state) and serve each screen route (/screen/1–5) from the built app.'],
            ['SR-6', 'Reliability', 'Ignore truncated or malformed packets without crashing; keep receiving data when the operator window is closed.'],
            ['SR-7', 'Usability', 'Report connection success or failure in Settings; restarting the network closes the previous socket first.'],
          ]},
        ],
      },
      {
        id: 'ops', label: 'FinishLynx integration',
        title: 'From the photo-finish camera to the big screen.',
        blocks: [
          { t: 'p', html: 'At the finish line, the <strong>FinishLynx photo-finish camera</strong> captures every athlete as they cross. The <strong>FinishLynx software</strong> turns those images into official data — athletes, lanes, bib numbers, affiliations and times — and RaceTimer receives it directly over the network (UDP). It is parsed, validated and shown on every screen within moments, with no manual re-typing.' },
          { t: 'flow', items: [
            { title: 'Photo-finish camera', text: 'Captures each athlete crossing the line' },
            { title: 'FinishLynx software', text: 'Reads athletes, lanes, bibs and times' },
            { title: 'UDP transfer', text: 'Results sent as UDP datagrams' },
            { title: 'RaceTimer app', text: 'Parses, validates and lays out the data' },
            { title: 'Screens', text: 'Clock, startlist and results for every audience' },
          ]},
          { t: 'p', html: 'In the startlist editor, each text layer is bound to a FinishLynx field (lane, bib number, name, affiliation…), so the athletes received from FinishLynx fill the template automatically. The app was tested in a lab with a large-format screen simulating real event conditions.' },
          { t: 'gal', items: [
            { src: A('rt-live-40.jpg'), title: 'Running clock', cap: 'streamed live to a display screen' },
            { src: A('rt-live-85.jpg'), title: 'Live startlist', cap: 'athletes received from FinishLynx: lane, name, affiliation' },
          ]},
        ],
      },
      {
        id: 'sitemap', label: 'Site map',
        title: 'Design on the left, configuration below.',
        blocks: [
          { t: 'p', html: 'The sidebar splits the app into two groups: <strong>Design</strong> — one editor per type of screen — and <strong>Configuration</strong> — templates, outputs and the FinishLynx connection. Every editor shares the same canvas, toolbar and properties panel, so learning one means knowing them all.' },
          { t: 'sitemap', root: 'RaceTimer Scoreboard', children: [
            { label: 'Startlist', accent: true, children: ['Canvas editor', 'FinishLynx field link', 'Logo / flag images', 'Send to screen'] },
            { label: 'Clock', accent: true, children: ['Running clock', 'Event title', 'LIVE / CLEAR', 'Auto-sync to live'] },
            { label: 'False Start', children: ['False start alert', 'Send to screen'] },
            { label: 'Records', children: ['Records board', 'Send to screen'] },
            { label: 'Template', children: ['My Saved Designs', 'Filter by type', 'Load into editor', 'Delete'] },
            { label: 'Outputs', children: ['Screens 1–5', 'Live preview', 'Empty / active state'] },
            { label: 'Settings', children: ['Network configuration', 'Test connection', 'FinishLynx data source (UDP)', 'Apply & Connect'] },
            { label: 'Display screens', children: ['Browser — /screen1…5', 'Full-screen output', 'Updates in real time'] },
          ]},
        ],
      },
      {
        id: 'userflow', label: 'User flows',
        title: 'Four journeys, from setup to the finish line.',
        blocks: [
          { t: 'userflow', title: 'Flow 1 — Connect to FinishLynx', legend: true, steps: [
            { label: 'Launch app', type: 'start' }, { label: 'Settings', type: 'screen' }, { label: 'Enter IP & port', type: 'action' },
            { label: 'Apply & Connect', type: 'action' }, { label: 'Connected?', type: 'decision' }, { label: 'Ready for race day', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 2 — Put the running clock on screen', steps: [
            { label: 'Template', type: 'start' }, { label: 'My Saved Designs', type: 'screen' }, { label: 'Load into Clock editor', type: 'action' },
            { label: 'Clock editor', type: 'screen' }, { label: 'Which screen?', type: 'decision' }, { label: 'Press LIVE', type: 'action' }, { label: 'Clock on big screen', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 3 — Build a startlist from FinishLynx data', steps: [
            { label: 'Load startlist template', type: 'start' }, { label: 'Startlist editor', type: 'screen' }, { label: 'Link layers to FinishLynx fields', type: 'action' },
            { label: 'Athletes fill in', type: 'screen' }, { label: 'Press LIVE', type: 'action' }, { label: 'Startlist on big screen', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 4 — Race day, automatically', steps: [
            { label: 'Athlete crosses the line', type: 'start' }, { label: 'Photo-finish camera', type: 'screen' }, { label: 'FinishLynx software', type: 'screen' },
            { label: 'UDP → RaceTimer', type: 'action' }, { label: 'Valid data?', type: 'decision' }, { label: 'Screens update', type: 'start' },
          ]},
        ],
      },
      {
        id: 'design', label: 'Design UI/UX',
        title: 'Turning technical data into information you read at a glance.',
        blocks: [
          { t: 'p', html: 'The visual identity was built for a real-time sports context. The objective: transform technical data (times, rankings, stopwatch) into information that is <strong>clear, hierarchical and immediately understandable</strong>.' },
          { t: 'h3', text: 'Colour palette' },
          { t: 'swatches', items: [
            { hex: '#ED0D0D', fg: '#fff', title: 'Accent red', text: 'Urgency, performance, important data' },
            { hex: '#000000', fg: '#fff', title: 'Black', text: 'Structure, visual foundation, stability' },
            { hex: '#FFFFFF', fg: '#000', title: 'White', text: 'Legibility, breathing room, contrast' },
          ]},
          { t: 'cards', cols: 4, items: [
            { title: 'Excellent contrast', text: 'For fast reading' },
            { title: 'Instant hierarchy', text: 'Of information' },
            { title: 'Built for giant screens', text: 'And outdoor conditions' },
            { title: 'Less visual fatigue', text: 'Over long events' },
          ]},
          { t: 'h3', text: 'Typography — Poppins' },
          { t: 'type', big: '10000m — J.F   1:04.0', mid: 'Startlist · Running Clock · Records · False Start', note: 'A large x-height keeps text readable from a distance; geometric shapes with soft curves look modern and balanced on screens, Retina and large-format displays.' },
          { t: 'h3', text: 'Applied UX foundations' },
          { t: 'cards', cols: 2, items: [
            { ic: 'H', title: 'Visual hierarchy', text: 'Information organised by importance, applying the Gestalt laws and Fitts’s law.', ref: 'Reference: ISO 9241-110' },
            { ic: 'A', title: 'Legibility & accessibility', text: 'Sans-serif typography and high contrast ratios.', ref: 'Reference: WCAG 2.1' },
            { ic: 'R', title: 'Responsiveness', text: 'Adapts to operator screens and giant LED displays.', ref: 'Reference: Nielsen heuristics' },
            { ic: 'C', title: 'Consistency & homogeneity', text: 'Uniform Vue.js components and the same patterns across every view.', ref: 'Reference: Bastien & Scapin' },
          ]},
        ],
      },
      {
        id: 'process', label: 'Design process',
        title: 'From grey boxes to a live broadcast tool.',
        blocks: [
          { t: 'p', html: 'I designed the whole application in Figma — low-fidelity wireframes, then a component library, then high-fidelity screens — before writing the Vue.js code.' },
          { t: 'stage', n: 1, text: 'Low-fidelity wireframes' },
          { t: 'gal', cols: 3, items: [
            { src: A('rt-wf-frame.jpg'), title: 'Frame editor', cap: 'canvas, toolbar, properties' },
            { src: A('rt-wf-text.jpg'), title: 'Text editor', cap: 'extended property panel' },
            { src: A('rt-wf-outputs.jpg'), title: 'Outputs', cap: 'five-screen overview' },
          ]},
          { t: 'stage', n: 2, text: 'Components & navigation system' },
          { t: 'fig', src: A('rt-components.jpg'), title: 'Sidebar component', cap: 'collapsed icon rail with tooltips, and an expanded state grouped into Design / Configuration' },
          { t: 'stage', n: 3, text: 'High-fidelity screens' },
          { t: 'gal', items: [
            { src: A('rt-text.jpg'), title: 'Design editor', cap: 'grid, snapping and live-screen targeting' },
            { src: A('rt-outputs.jpg'), title: 'Outputs', cap: 'what is live on each of the five screens' },
            { src: A('rt-shape.jpg'), title: 'Shape tool', cap: 'position, size, rotation and background' },
            { src: A('rt-template.jpg'), title: 'My Saved Designs', cap: 'reusable clock, records and startlist templates' },
          ]},
          { t: 'stage', n: 4, text: 'Built & running' },
          { t: 'gal', items: [
            { src: A('rt-live-70.jpg'), title: 'Startlist editor', cap: 'FinishLynx fields bound to text layers' },
            { src: A('rt-live-8.jpg'), title: 'Network configuration', cap: 'IPv4 binding, port, test connection' },
          ]},
        ],
      },
      {
        id: 'wireframes', label: 'Wireframes',
        title: 'Every screen of the operator journey, in greyscale.',
        blocks: [
          { t: 'p', html: 'Alongside the Figma wireframes above, these greyscale wireframes cover every screen of the operator journey — from connecting to FinishLynx to the full-screen displays — so the flow could be checked end to end before colour.' },
          { t: 'gal', cols: 3, items: [
            { src: A('rt-wfs-settings.png'), title: 'Settings — network' }, { src: A('rt-wfs-connected.png'), title: 'Connected (UDP)' }, { src: A('rt-wfs-templates.png'), title: 'My Saved Designs' },
            { src: A('rt-wfs-clock.png'), title: 'Clock editor' }, { src: A('rt-wfs-outputs.png'), title: 'Outputs' }, { src: A('rt-wfs-bigclock.png'), title: 'Big screen — clock' },
            { src: A('rt-wfs-startlist.png'), title: 'Startlist editor' }, { src: A('rt-wfs-startlive.png'), title: 'Startlist live' }, { src: A('rt-wfs-bigstart.png'), title: 'Big screen — startlist' },
          ]},
          { t: 'h3', text: 'Wireframe user flow' },
          { t: 'p', html: 'Orange boxes mark the element the operator clicks; arrows show where it leads.' },
          { t: 'fig', src: A('rt-flow-wireframe.png'), title: 'Wireframe user flow', cap: 'settings → connected → saved designs → clock editor → outputs → big screen; and saved designs → startlist editor → big screen' },
        ],
      },
      {
        id: 'hifi', label: 'Hi-fi screen flow',
        title: 'The final app, click by click.',
        blocks: [
          { t: 'fig', src: A('rt-flow-hifi.png'), title: 'Hi-fi user flow', cap: 'Apply & Connect → Template → Load into Clock editor → LIVE → Outputs → big screen; Load into Startlist editor → FinishLynx link → big screen' },
          { t: 'screenflow', title: 'Clock journey', items: [
            { src: A('rt-live-8.jpg'), title: 'Network settings' }, { src: A('rt-template.jpg'), title: 'My Saved Designs' }, { src: A('rt-text.jpg'), title: 'Design editor' },
            { src: A('rt-outputs.jpg'), title: 'Outputs' }, { src: A('rt-live-40.jpg'), title: 'Clock on screen' },
          ]},
          { t: 'screenflow', title: 'Startlist journey', items: [
            { src: A('rt-live-70.jpg'), title: 'Startlist editor' }, { src: A('rt-shape.jpg'), title: 'Shapes & layout' }, { src: A('rt-live-85.jpg'), title: 'Startlist on screen' },
          ]},
        ],
      },
      {
        id: 'arch', label: 'Architecture',
        title: 'A simplified three-tier architecture.',
        blocks: [
          { t: 'fig', src: A('rt-architecture.jpg'), title: 'Architecture', cap: 'presentation (Vue.js), business logic (Node.js), data (appState in RAM)' },
          { t: 'table', head: ['Layer', 'Responsibilities'], rows: [
            ['Frontend — Vue.js + Vite', 'Displays the data, manages the views (Startlist, Running Clock, Records, False Start, Results) and provides the operator interface.'],
            ['Backend — Node.js', 'Listens on UDP, parses the data, exposes a REST API and Server-Sent Events.'],
            ['Electron', 'System and network access; packages everything as a desktop application.'],
            ['Data', 'In-memory appState state manager shared by processing and distribution.'],
          ]},
          { t: 'h3', text: 'Quality — tested before every race' },
          { t: 'p', html: 'A wrong time on a stadium screen is visible to everyone, so the backend is covered by <strong>42 automated tests</strong> on Node’s built-in test runner. FinishLynx packets, the UDP socket and Electron are simulated, so the whole pipeline can be checked in seconds without a camera or a network.' },
          { t: 'out', items: [
            { b: '17 tests', s: 'FinishLynx parser: name initials, sprint and marathon times, DNF / DNS / DQ / FS, empty fields' },
            { b: '18 tests', s: 'UDP listener: running clock to every screen, start list vs results layouts, Clear=1, no duplicates' },
            { b: '7 tests', s: 'Broadcast server: live state, Server-Sent Events clock, screen routes' },
          ]},
          { t: 'chips', items: ['node:test', 'Mocks & fakes', 'UDP', 'Server-Sent Events'] },
        ],
      },
      {
        id: 'network', label: 'Network engineering',
        title: 'Lightweight, fast, built for real time.',
        blocks: [
          { t: 'cards', cols: 2, items: [
            { ic: 'FL', title: 'Data source — FinishLynx', text: 'The world reference for photo-finish systems.' },
            { ic: 'UDP', title: 'Communication — UDP', text: 'No guaranteed delivery, but very fast broadcast and suited to real time — so validation happens on our side.' },
          ]},
          { t: 'h3', text: 'Processing & distribution' },
          { t: 'flow', items: [
            { title: 'udpListener.js', text: 'Receives packets → parses → validates' },
            { title: 'REST API', text: 'Startlist · Records · static information' },
            { title: 'SSE stream', text: 'Running clock · continuous real-time data' },
          ]},
          { t: 'p', html: '<strong>Why this split:</strong> data that rarely changes is fetched over REST, while the running clock is pushed continuously over SSE — light, high-performance communication.' },
        ],
      },
      {
        id: 'gov', label: 'Project governance',
        title: 'Agile Kanban on Trello, GitFlow on GitHub.',
        blocks: [
          { t: 'h3', text: 'Trello workflow' },
          { t: 'kanban', items: ['Information', 'Task', 'To do', 'In progress', 'Blocked', 'Code review', 'Tested & done'] },
          { t: 'p', html: 'Benefits: task tracking and full traceability of every change.' },
          { t: 'h3', text: 'GitFlow strategy' },
          { t: 'branches', items: [
            { name: 'main', color: '#ED0D0D', text: 'Production releases' },
            { name: 'develop', color: '#333333', text: 'Integration branch' },
            { name: 'feature', color: 'var(--accent)', dark: true, text: 'One branch per feature' },
          ]},
        ],
      },
      {
        id: 'security', label: 'Security',
        title: 'Protecting the FinishLynx parser and the code.',
        blocks: [
          { t: 'cards', cols: 2, items: [
            { ic: 'check', title: 'UDP packet validation', text: 'Error handling with try/catch and filtering of corrupted data before it reaches a screen.' },
            { ic: 'lock', title: 'Code protection', text: 'JavaScript obfuscation (lexical renaming, flow flattening, string encryption) and a sealed ASAR package to limit reverse-engineering.' },
          ]},
          { t: 'fig', src: A('rt-security.jpg'), title: 'Security pipeline', cap: 'readable source → obfuscation (Vite/Rollup) → sealed ASAR → protected .exe' },
        ],
      },
      {
        id: 'outcome', label: 'Outcome',
        title: 'Validated in the lab, proven at the marathon.',
        blocks: [
          { t: 'out', items: [
            { b: 'Live', s: 'Deployed at the 9th Rabat International Marathon' },
            { b: '5 screens', s: 'Controlled from one operator interface' },
            { b: 'UX + Code + Network', s: 'Designed and engineered end to end' },
          ]},
          { t: 'h3', text: 'Tested with the people who run it' },
          { t: 'cards', cols: 3, items: [
            { title: '3 design iterations', text: 'The interface was redesigned three times based on feedback from the Racetimer team.' },
            { title: 'Easy without technical skills', text: 'Racetimer staff used the app and found it easy to operate, even without a technical background.' },
            { title: '~10 categories, 0 downtime', text: 'On race day it showed results for about ten categories instantly, with no breakdown.' },
          ]},
          { t: 'p', html: 'This project combined UX/UI design, software development and network engineering into one real-time broadcasting tool. The tests validated the solution and showed the value of this architecture for sporting events.' },
        ],
      },
    ],
  },

  /* ============================ WALKHADMAA ============================ */
  {
    id: 'walkhadmaa',
    title: 'WalKhadmaa',
    card: 'AI-assisted job search & recruiting app for Morocco',
    summary: 'A Flutter + Firebase mobile app where candidates find jobs that fit them and recruiters hire faster — designed in Figma, built in 10 Scrum sprints, with Gemini AI for match scores, a job-search assistant and cover letters.',
    tag: 'Mobile · UX/UI · Flutter · AI',
    cats: ['ux', 'full', 'ai'],
    featured: true,
    thumb: { video: A('walkhadmaa.mp4'), poster: A('walkhadmaa.jpg') },
    kicker: 'Case study · Academic project · ENSAD Mohammedia',
    h1: ['WalKhadmaa — the job app that ', 'matches people to work', ', in French and Arabic'],
    lead: 'A two-sided mobile app for the Moroccan job market: <strong>candidates</strong> search, get AI-ranked offers and follow every application in real time; <strong>recruiters</strong> publish, sort and interview from their phone; <strong>administrators</strong> moderate the platform. This case study is told three times — once per discipline: <strong>UX/UI design</strong>, <strong>development</strong> and <strong>AI</strong>.',
    meta: [
      ['Role', 'UX/UI Designer & Flutter Developer · team of 2'],
      ['Context', 'ENSAD Mohammedia · Project management · 2026–2027'],
      ['Stack', 'Flutter · Firebase · Gemini (Firebase AI Logic)'],
      ['Method', 'Scrum · 10 sprints in Jira'],
    ],
    cover: { video: A('walkhadmaa-demo-voice.mp4'), poster: A('wk-demo-poster.jpg'), portrait: true, sound: true },
    parts: {
      ux: { label: 'UX/UI design', intro: 'Research, information architecture, flows, low- to high-fidelity screens and a design system — the process that decides what the app should be.' },
      full: { label: 'Development', intro: 'Architecture, Scrum delivery and the engineering problems of shipping a secure two-sided app on a free Firebase plan.' },
      ai: { label: 'AI', intro: 'Which AI technology was used, where it helps, and how it was made reliable, private and cheap.' },
    },
    chapters: [
      {
        id: 'overview', label: 'Overview',
        title: 'One app, three users, one main problem.',
        blocks: [
          { t: 'p', html: 'WalKhadmaa (“<em>wal khadma</em>” — Moroccan for “and the job?”) connects three kinds of users. Each discipline below tackles a different side of the same main problem.' },
          { t: 'cards', cols: 3, items: [
            { ic: 'users', title: 'Candidates', text: 'Find relevant offers, apply in three taps, follow every status, talk to recruiters.' },
            { ic: 'case', title: 'Recruiters', text: 'Publish offers, sort applications, keep team notes, schedule interviews, read statistics.' },
            { ic: 'shield', title: 'Administrators', text: 'Review reported offers, verify companies, follow the platform’s health.' },
          ]},
          { t: 'h3', text: 'The main problem' },
          { t: 'quote', text: '“Young Moroccan job seekers and small-business recruiters have no single, trustworthy, mobile-first place to meet: offers are scattered, applications get no answer, and nobody helps candidates see which jobs really fit them.”' },
          { t: 'p', html: 'That main problem breaks down into sub-problems that each discipline solved in its own way:' },
          { t: 'flow', cols: 3, items: [
            { title: 'UX/UI design', text: 'Feedback, trust, effort and language — make the journey clear for every user' },
            { title: 'Development', text: 'Security, real time and cost — ship it reliably on a free plan in 10 sprints' },
            { title: 'AI', text: 'Relevance and writing — help without inventing, leaking data or costing money' },
          ]},
        ],
      },

      /* ---------------- PART 1 — UX/UI DESIGN ---------------- */
      {
        id: 'research', label: 'UX research', part: 'ux',
        title: 'The people who need it most are young, connected and unanswered.',
        blocks: [
          { t: 'p', html: 'I started with desk research on the Moroccan labour market and on how people get online. The numbers set the brief: the app must speak to <strong>young graduates first</strong>, and it must be <strong>mobile-first</strong>.' },
          { t: 'stats', items: [
            { b: '37.2%', s: 'unemployment rate of 15–24 year-olds in Morocco in 2025, versus 13% for the whole country.', src: 'HCP, 2026', href: 'https://www.hcp.ma/file/247824/' },
            { b: '19.1%', s: 'unemployment rate of graduates in 2025 — graduates remain among the most affected groups.', src: 'HCP, 2026', href: 'https://www.hcp.ma/file/247824/' },
            { b: '52.9%', s: 'of unemployed people in 2025 had never worked — first jobs are the hardest to find.', src: 'HCP, 2026', href: 'https://www.hcp.ma/file/247824/' },
            { b: '112.6%', s: 'internet penetration rate in Morocco at the end of 2025, driven by mobile.', src: 'ANRT, 2026', href: 'https://fr.allafrica.com/stories/202603180488.html' },
          ]},
          { t: 'h3', text: 'Benchmark' },
          { t: 'table', head: ['Where people look today', 'What works', 'What hurts'], rows: [
            ['Generic job boards', 'Many offers, filters', 'Desktop-first, long forms, no status after applying'],
            ['Professional social networks', 'Company pages, networking', 'Built for experienced profiles, little for first jobs'],
            ['Social-media groups', 'Fast, local, mobile', 'No structure, no follow-up, unverified recruiters'],
          ]},
          { t: 'p', html: 'The gap: nothing combined <strong>mobile speed</strong>, <strong>structured applications with feedback</strong> and <strong>trust signals</strong> — in French and Arabic.' },
        ],
      },
      {
        id: 'personas', label: 'Personas', part: 'ux',
        title: 'Who WalKhadmaa is for.',
        blocks: [
          { t: 'p', html: 'Three proto-personas built from the research. They are <strong>composites, not real individuals</strong>.' },
          { t: 'personas', items: [
            { name: 'Salma', age: 23, role: 'New computer-science graduate · Casablanca', quote: 'I send CVs everywhere and never know if anyone read them.',
              goals: ['Find a first job that matches her skills', 'Apply quickly from her phone', 'Know where each application stands'],
              pains: ['Offers scattered across sites and groups', 'Silence after applying', 'Writing a new cover letter every time'],
              help: 'AI match scores, applying in three taps with an AI-drafted letter, and a live status for every application.',
              evidence: 'Youth (37.2%) and graduate (19.1%) unemployment, and first-job seekers (HCP, 2025 data).' },
            { name: 'Karim', age: 38, role: 'Co-founder & recruiter · 30-person digital agency', quote: 'I don’t have an HR team — I recruit between two client meetings.',
              goals: ['Publish an offer in minutes', 'Shortlist quickly', 'Share the work with a colleague'],
              pains: ['Hundreds of unsorted CVs by email', 'No history of who was contacted', 'Candidates doubt small companies'],
              help: 'Status pipeline, screening questions, private team notes, interview scheduling and a verified-company badge.',
              evidence: 'Benchmark: generic boards and social groups give recruiters no structured pipeline.' },
            { name: 'Nadia', age: 31, role: 'Platform administrator', quote: 'One fake offer is enough to make candidates leave.',
              goals: ['Remove fraudulent offers fast', 'Verify real companies', 'See how the platform is used'],
              pains: ['Fake offers asking for money', 'No visibility on activity'],
              help: 'A moderation queue for reported offers, a company-badge switch and platform statistics.',
              evidence: 'Benchmark: unverified recruiters in social-media groups.' },
          ]},
          { t: 'sources', items: [
            { title: 'Note d’information sur la situation du marché du travail en 2025', pub: 'Haut-Commissariat au Plan (HCP), February 2026', href: 'https://www.hcp.ma/file/247824/' },
            { title: 'Chômage : le taux recule mais reste élevé à 13% en 2025', pub: 'Le360, February 2026', href: 'https://fr.le360.ma/economie/chomage-le-taux-recule-mais-reste-eleve-a-13-en-2025_OMADTCAE4RG7FGWEOQZTJDB3JQ/' },
            { title: 'Téléphonie mobile — 59,16 millions d’abonnés à fin décembre 2025 (ANRT dashboard)', pub: 'AllAfrica / MAP, March 2026', href: 'https://fr.allafrica.com/stories/202603180488.html' },
          ]},
        ],
      },
      {
        id: 'ux-problems', label: 'UX problems & solutions', part: 'ux',
        title: 'Main UX problem: the journey gives no feedback and no reason to trust it.',
        blocks: [
          { t: 'quote', text: '“How might we make finding, applying and recruiting feel clear, fast and trustworthy on a phone — for a first-time job seeker and a recruiter without an HR team?”' },
          { t: 'ch', labels: ['Sub-problem', 'Sub-solution'], items: [
            { a: 'Applications disappear into a void', ad: 'Candidates never know whether a recruiter opened their file.', b: 'A visible status for every application', bd: 'Sent → In review → Interview → Decision, with a timeline, colour-coded chips and a notification centre.' },
            { a: 'Too much effort on a small screen', ad: 'Long forms and re-typing the same profile discourage applying.', b: 'Profile once, apply in three taps', bd: 'A completion gauge guides the profile; saved preferences pre-fill filters; applying reuses the profile and CV.' },
            { a: 'Nothing proves an offer is real', ad: 'Fake offers and unknown companies make candidates hesitate.', b: 'Trust signals everywhere', bd: 'Verified-company badge, “report this offer” on every job, and an admin moderation queue.' },
            { a: 'Recruiters drown in CVs', ad: 'Small companies sort applications by hand, with no shared memory.', b: 'A pipeline built for small teams', bd: 'Status filters, screening questions, private notes, interview scheduling and a dashboard.' },
            { a: 'One language does not fit all', ad: 'Users read French and Arabic; sign-up friction loses people.', b: 'Arabic RTL, onboarding and Google sign-in', bd: 'The whole interface flips right-to-left; three onboarding screens and one-tap Google sign-in lower the entry cost.' },
          ]},
        ],
      },
      {
        id: 'ux-process', label: 'Design process', part: 'ux',
        title: 'From user stories to a tested prototype, sprint by sprint.',
        blocks: [
          { t: 'flow', items: [
            { title: 'Research', text: 'Desk research, benchmark, personas' },
            { title: 'User stories', text: 'Written and estimated in Jira, per role' },
            { title: 'Architecture', text: 'Site map and user flows per role' },
            { title: 'Low-fidelity', text: 'Grey layouts to validate structure' },
            { title: 'High-fidelity', text: 'Design system applied, Figma prototype' },
          ]},
          { t: 'p', html: 'Design ran <strong>one sprint ahead of development</strong>: the screens of sprint N were wireframed and validated during sprint N−1, then handed to Flutter with the same tokens (colours, radius, spacing) as the code.' },
        ],
      },
      {
        id: 'sitemap', label: 'Site map', part: 'ux',
        title: 'Three roles, one shared core.',
        blocks: [
          { t: 'sitemap', root: 'WalKhadmaa', children: [
            { label: 'Shared', children: ['Onboarding', 'Sign up / sign in', 'Google sign-in', 'Forgot password', 'Messages', 'Notifications', 'Account & language'] },
            { label: 'Candidate', accent: true, children: ['Jobs + recommendations', 'Search & filters', 'Map', 'Job detail', 'Apply', 'My applications', 'Favourites', 'Profile & PDF CV', 'AI assistant'] },
            { label: 'Recruiter', accent: true, children: ['My jobs + dashboard', 'Post / duplicate a job', 'Applications', 'Candidate file & notes', 'Interviews', 'CV library', 'Company & team'] },
            { label: 'Administrator', children: ['Moderation', 'Company badges', 'Platform statistics'] },
          ]},
        ],
      },
      {
        id: 'userflow', label: 'User flows', part: 'ux',
        title: 'One flow per role, from intent to result.',
        blocks: [
          { t: 'userflow', title: 'Flow 1 — Candidate applies', legend: true, steps: [
            { label: 'Open app', type: 'start' }, { label: 'Recommended jobs', type: 'screen' }, { label: 'Open a job', type: 'action' }, { label: 'Profile complete?', type: 'decision' },
            { label: 'Apply (+ AI letter)', type: 'action' }, { label: 'Status timeline', type: 'screen' }, { label: 'Interview invite', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 2 — Recruiter hires', steps: [
            { label: 'Post a job', type: 'start' }, { label: 'Applications', type: 'screen' }, { label: 'Open candidate', type: 'action' }, { label: 'Good fit?', type: 'decision' },
            { label: 'Schedule interview', type: 'action' }, { label: 'Message & decide', type: 'screen' }, { label: 'Hired', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 3 — Administrator moderates', steps: [
            { label: 'Offer reported', type: 'start' }, { label: 'Moderation queue', type: 'screen' }, { label: 'Review offer', type: 'action' }, { label: 'Fraudulent?', type: 'decision' },
            { label: 'Close & notify  /  dismiss', type: 'start' },
          ]},
        ],
      },
      {
        id: 'lofi', label: 'Low-fidelity', part: 'ux',
        title: 'Lo-fi: structure before style.',
        blocks: [
          { t: 'p', html: 'Every screen started in greyscale — text as bars, icons as placeholders — so reviews focused on hierarchy and navigation, not colour. 57 screens were drawn for sprints 1 to 10.' },
          { t: 'fig', src: A('wk-lofi-candidate.png'), title: 'Candidate', cap: 'welcome, job list, job detail, apply, recommendations' },
          { t: 'fig', src: A('wk-lofi-recruiter.png'), title: 'Recruiter', cap: 'post a job, my jobs, applications, candidate file, dashboard' },
          { t: 'fig', src: A('wk-lofi-admin.png'), title: 'Administrator & shared', cap: 'sign in, messages, moderation, badges, statistics' },
          { t: 'h3', text: 'Wireframe user flow' },
          { t: 'fig', src: A('wk-flow-wireframe.png'), title: 'Candidate applies', cap: 'browse → open → apply → track → interview invite' },
        ],
      },
      {
        id: 'system', label: 'Design system', part: 'ux',
        title: 'Calm blue for trust, one accent per meaning.',
        blocks: [
          { t: 'swatches', items: [
            { hex: '#0052CC', fg: '#fff', title: 'Trust blue', text: 'Primary actions, links, active navigation' },
            { hex: '#172B4D', fg: '#fff', title: 'Navy', text: 'Titles and strong text' },
            { hex: '#00875A', fg: '#fff', title: 'Green', text: 'Salary, success, “hired”' },
            { hex: '#FF8B00', fg: '#fff', title: 'Orange', text: 'Interviews and warnings' },
            { hex: '#DE350B', fg: '#fff', title: 'Red', text: 'Errors, rejection, destructive actions' },
            { hex: '#5243AA', fg: '#fff', title: 'Purple', text: 'Reserved for AI content only' },
          ]},
          { t: 'type', big: 'Trouvez l’emploi qui vous correspond', mid: 'Inter — Title 24/800 · Section 17/700 · Body 15/400 · Label 12/600', note: 'One typeface across French and Arabic layouts; hierarchy comes from size and weight. Buttons 50 px high with 10 px radius, cards 14 px radius with a 1 px border.' },
          { t: 'gal', items: [
            { src: A('wk-ds-colors.jpg'), title: 'Colour tokens', cap: 'same values as the Flutter theme' },
            { src: A('wk-ds-type.jpg'), title: 'Typography scale' },
            { src: A('wk-ds-cards.jpg'), title: 'Cards & lists', cap: 'job card, status chips, list items' },
            { src: A('wk-ds-ai.jpg'), title: 'Navigation, AI & feedback', cap: 'AI tag, match badge, notifications' },
          ]},
        ],
      },
      {
        id: 'hifi', label: 'Hi-fi screen flow', part: 'ux',
        title: 'The final screens, role by role.',
        blocks: [
          { t: 'screenflow', title: 'Candidate', items: [
            { src: A('wk-hf-09-01.jpg'), title: 'Onboarding' }, { src: A('wk-hf-01-03.jpg'), title: 'Sign in' }, { src: A('wk-hf-05-01.jpg'), title: 'Recommended for you' },
            { src: A('wk-hf-03-02.jpg'), title: 'Search & filters' }, { src: A('wk-hf-03-03.jpg'), title: 'Job detail' }, { src: A('wk-hf-06-03.jpg'), title: 'Apply with AI letter' },
            { src: A('wk-hf-04-02.jpg'), title: 'My applications' }, { src: A('wk-hf-07-02.jpg'), title: 'Interview invite' }, { src: A('wk-hf-09-07.jpg'), title: 'Jobs on a map' },
          ]},
          { t: 'screenflow', title: 'Recruiter', items: [
            { src: A('wk-hf-02-05.jpg'), title: 'Company page' }, { src: A('wk-hf-03-06.jpg'), title: 'Post a job' }, { src: A('wk-hf-04-03.jpg'), title: 'Applications' },
            { src: A('wk-hf-07-05.jpg'), title: 'Candidate & notes' }, { src: A('wk-hf-07-03.jpg'), title: 'Schedule interview' }, { src: A('wk-hf-08-01.jpg'), title: 'CV library' }, { src: A('wk-hf-10-01.jpg'), title: 'Dashboard' },
          ]},
          { t: 'screenflow', title: 'Administrator', items: [
            { src: A('wk-hf-08-05.jpg'), title: 'Moderation' }, { src: A('wk-hf-10-04.jpg'), title: 'Company badges' }, { src: A('wk-hf-10-02.jpg'), title: 'Platform stats' },
          ]},
          { t: 'h3', text: 'Hi-fi user flow' },
          { t: 'fig', src: A('wk-flow-hifi.jpg'), title: 'Recruiter hires', cap: 'post a job → sort → candidate file → interview → results' },
        ],
      },

      /* ---------------- PART 2 — DEVELOPMENT ---------------- */
      {
        id: 'dev-problems', label: 'Dev problems & solutions', part: 'full',
        title: 'Main development problem: a secure, real-time, two-sided app — on a free plan, in ten sprints.',
        blocks: [
          { t: 'quote', text: '“How do we deliver candidate, recruiter and admin apps that share live data safely, without paid cloud services, in ten two-person sprints?”' },
          { t: 'ch', labels: ['Sub-problem', 'Sub-solution'], items: [
            { a: 'No file storage on the free Firebase plan', ad: 'The Spark plan has no Cloud Storage, yet candidates must upload CVs and photos.', b: 'Files stored as Firestore chunks', bd: 'CVs (5 MB max) and images are split into chunks in Firestore, with an owner and a list of allowed readers checked by security rules.' },
            { a: 'Three roles, one database', ad: 'A candidate must never read another candidate’s file; a recruiter only sees their own applications.', b: 'Role-aware security rules', bd: 'Firestore rules check the role, the owner, the allowed fields and the allowed status changes — e.g. a candidate can withdraw but never accept.' },
            { a: 'Real time without Cloud Functions', ad: 'Statuses, messages and notifications must appear instantly, with no server code.', b: 'Firestore streams + client-written events', bd: 'Every screen listens to live queries; each action writes a notification document that rules only let the author create.' },
            { a: 'Recruiting is a team job', ad: 'Data was keyed to one recruiter account per company.', b: 'Members and email invitations', bd: 'A members sub-collection and a memberOf() rule let a whole team share offers, applications, notes and messages.' },
            { a: 'Features that usually cost money', ad: 'Maps need geocoding, PDFs need a server, sign-in needs providers.', b: 'Do it on the device', bd: 'City coordinates table + OpenStreetMap, PDF CV generated in Dart, Google sign-in through Firebase Auth.' },
          ]},
        ],
      },
      {
        id: 'architecture', label: 'Architecture', part: 'full',
        title: 'A Flutter client talking directly to Firebase.',
        blocks: [
          { t: 'flow', items: [
            { title: 'Flutter app', text: 'Screens per role, Material 3, French + Arabic RTL' },
            { title: 'Services', text: 'Auth, Db, Storage, Push, AI, PDF' },
            { title: 'Firebase Auth', text: 'Email + Google, email verification' },
            { title: 'Cloud Firestore', text: 'Live data, files as chunks, notifications' },
            { title: 'Security rules', text: 'Roles, owners, fields and status transitions' },
          ]},
          { t: 'table', head: ['Collection', 'Holds', 'Who can write'], rows: [
            ['users / candidates / companies', 'Role, profile, company page, verified badge', 'Owner (badge: admin only)'],
            ['jobs', 'Offers, status, counters, screening questions', 'Company members'],
            ['applications', 'Snapshot of the profile, status history, interview', 'Candidate creates; recruiter changes status'],
            ['conversations / messages', 'Candidate ↔ company chat', 'The two sides only'],
            ['notifications', 'In-app notification centre', 'Author of the action; reader marks read'],
            ['reports · admins', 'Reported offers, administrator list', 'Candidates report; admins resolve'],
          ]},
          { t: 'chips', items: ['Flutter', 'Dart', 'Material 3', 'Firebase Auth', 'Cloud Firestore', 'Security rules', 'Firebase Messaging', 'App Check', 'google_sign_in', 'flutter_map', 'pdf', 'Jira', 'Git'] },
        ],
      },
      {
        id: 'scrum', label: 'Scrum delivery', part: 'full',
        title: 'Ten sprints, tracked in Jira.',
        blocks: [
          { t: 'p', html: 'The project ran in Scrum with two people. User stories were estimated in story points, burn-up charts kept each sprint under its ideal line, and the team’s Jira velocity report averaged <strong>23.5 points per sprint</strong>.' },
          { t: 'table', head: ['Sprint', 'Goal'], rows: [
            ['1', 'Accounts: sign-up with role, sign-in, password reset, email verification, account deletion'],
            ['2', 'Profiles: candidate profile, experiences, skills, CV upload; company page'],
            ['3', 'Offers: publish and manage jobs; search, filters, favourites, job detail'],
            ['4', 'Applications: apply, track status, recruiter pipeline, decisions with message'],
            ['5', 'AI recommendations, search preferences, job alerts, notification centre, withdraw'],
            ['6', 'AI assistant, AI cover letter, AI guardrails, report an offer'],
            ['7', 'Messaging, interviews, screening questions, private notes, notification settings'],
            ['8', 'CV library, profile visibility, recruiting team, verified badge, moderation'],
            ['9', 'Onboarding, Google sign-in, Arabic RTL, PDF CV, map, sharing'],
            ['10', 'Dashboards, duplicate offer, admin statistics, release preparation'],
          ]},
          { t: 'out', items: [
            { b: '10', s: 'sprints, from accounts to production' },
            { b: '57', s: 'screens designed for 3 roles' },
            { b: '23.5', s: 'average story points per sprint' },
          ]},
        ],
      },
      {
        id: 'dev-showcase', label: 'Built features', part: 'full',
        title: 'Features that look simple and weren’t.',
        blocks: [
          { t: 'fig', src: A('wk-hifi-dev.jpg'), title: 'Shipped in sprints 8–10', cap: 'Arabic right-to-left layout, jobs on a map, PDF CV, recruiting team' },
          { t: 'cards', cols: 2, items: [
            { ic: 'globe', title: 'Arabic in one tap', text: 'The locale switches live; Flutter mirrors every layout right-to-left, and the main texts are translated.' },
            { ic: 'lock', title: 'Rules tested like code', text: 'Each new collection shipped with its security rule: who reads, who writes, which fields, which transitions.' },
            { ic: 'check', title: 'Pure-Dart unit tests', text: 'Search, match scoring, data masking and model parsing are plain Dart, tested without a device.' },
            { ic: 'chart', title: 'Counting without downloading', text: 'Admin statistics use Firestore aggregation queries, so no documents are downloaded to count them.' },
          ]},
        ],
      },

      /* ---------------- PART 3 — AI ---------------- */
      {
        id: 'ai-problems', label: 'AI problems & solutions', part: 'ai',
        title: 'Main AI problem: candidates can’t tell which offers fit them — and writing applications is hard.',
        blocks: [
          { t: 'quote', text: '“How can AI rank offers for each profile and help candidates apply, without inventing jobs, leaking personal data or creating a bill?”' },
          { t: 'ch', labels: ['Sub-problem', 'Sub-solution'], items: [
            { a: 'Language models invent things', ad: 'An assistant could “recommend” offers that do not exist.', b: 'Grounded with function calling', bd: 'Gemini can only answer about jobs by calling searchJobs and jobDetails, which read the real offers in Firestore.' },
            { a: 'Free text is hard to use in an interface', ad: 'A score hidden in a paragraph can’t be shown as a badge.', b: 'Structured output with a JSON schema', bd: 'Match scoring forces a JSON response: job id, score 0–100 and a reason of at most 12 words.' },
            { a: 'Personal data must not leave the phone', ad: 'Users may type a phone number, ID card or bank details.', b: 'Masking before every call', bd: 'Emails, phone numbers, ID-card numbers, bank and card numbers are replaced by placeholders; the profile is sent without email or phone.' },
            { a: 'Abuse and cost', ad: 'An open AI endpoint can be spammed and burn the quota.', b: 'App Check + a daily quota', bd: 'Calls carry an App Check token, and a Firestore counter guarded by rules limits each user to 30 assistant messages a day.' },
            { a: 'AI is not always available', ad: 'No network, quota reached or a rejected token must not break the app.', b: 'A local fallback score', bd: 'A deterministic Dart score (skills, city, experience, title, preferences) takes over, so recommendations always appear.' },
            { a: 'Users must know what is AI', ad: 'Generated text presented as fact erodes trust.', b: 'Label and explain', bd: 'Purple is reserved for AI: a “Generated by AI” tag, a reason under every score, and an editable draft letter.' },
          ]},
        ],
      },
      {
        id: 'ai-tech', label: 'AI technology', part: 'ai',
        title: 'Gemini, called from the app through Firebase AI Logic.',
        blocks: [
          { t: 'p', html: 'The app uses <strong>Firebase AI Logic</strong> (the <code>firebase_ai</code> Flutter package) to call <strong>Google Gemini</strong> through the Gemini Developer API — no API key in the app and no back-end to run, which keeps it compatible with the free Firebase plan. Requests are protected by <strong>Firebase App Check</strong> (Play Integrity in release, a debug provider in development).' },
          { t: 'cards', cols: 3, items: [
            { ic: 'chart', title: 'Match scoring', text: 'The 12 most promising offers (pre-ranked locally) are scored in one request with a JSON schema; results are cached for 3 days in Firestore.' },
            { ic: 'chat', title: 'Job-search assistant', text: 'A chat session with automatic function calling: Gemini decides when to call searchJobs or jobDetails, then answers in French or Arabic.' },
            { ic: 'send', title: 'Cover-letter draft', text: 'A system instruction limits the letter to 180 words and forbids inventing degrees, experience or numbers.' },
          ]},
          { t: 'flow', items: [
            { title: 'Profile + offers', text: 'Profile without email or phone; public offer data only' },
            { title: 'Local pre-ranking', text: 'Dart score picks the 12 best candidates for AI' },
            { title: 'Gemini', text: 'JSON-schema scores, or tool calls into Firestore' },
            { title: 'Guardrails', text: 'Masking, safety filters, App Check, daily quota' },
            { title: 'Interface', text: 'Match badge, reason, AI tag — or local fallback' },
          ]},
          { t: 'fig', src: A('wk-hifi-ai.jpg'), title: 'The AI features', cap: 'match scores, assistant, natural-language search and the AI cover letter' },
          { t: 'chips', items: ['Google Gemini', 'Firebase AI Logic', 'Function calling', 'Structured output (JSON schema)', 'System instructions', 'Safety settings', 'Firebase App Check', 'PII masking', 'Firestore cache'] },
        ],
      },
      {
        id: 'outcome', label: 'Outcome',
        title: 'Running on a real phone, tested with candidates.',
        blocks: [
          { t: 'out', items: [
            { b: '3 roles', s: 'candidate, recruiter and administrator in one Flutter app' },
            { b: '3 AI features', s: 'match scores, assistant, cover letter — all with guardrails' },
            { b: '0 servers', s: 'Firebase and Gemini on the free plan, no back-end to maintain' },
          ]},
          { t: 'h3', text: 'User testing' },
          { t: 'p', html: 'The prototype was tested with <strong>5 job candidates</strong>, who gave positive feedback on the application flow.' },
          { t: 'h3', text: 'Next steps' },
          { t: 'cards', cols: 3, items: [
            { title: 'Test the recruiter side', text: 'Run the same test with small-company recruiters.' },
            { title: 'Measure the AI', text: 'Compare AI scores with recruiters’ decisions and tune the reasons.' },
            { title: 'Play Store release', text: 'Enforce App Check and move push notifications to Cloud Functions.' },
          ]},
        ],
      },
    ],
  },

  /* ============================ FASHIONFLOW ============================ */
  {
    id: 'fashionflow',
    title: 'FashionFlow',
    card: 'Video-first e-commerce platform',
    summary: 'Editorial storefront where every product moves. Angular, Spring Boot, PostgreSQL, Docker.',
    tag: 'Full-stack · UX/UI',
    cats: ['full', 'ux'],
    thumb: { video: A('fashionflow.mp4'), poster: A('fashionflow.jpg') },
    kicker: 'Case study · Full-stack engineering & UI/UX design',
    h1: ['FashionFlow — an immersive, ', 'video-first', ' e-commerce platform'],
    lead: 'End-to-end architecture, an interactive storefront, AI-assisted product recommendations and a full-stack implementation built with Angular, Spring Boot, PostgreSQL and Docker.',
    meta: [
      ['Role', 'Full-Stack Engineer & UI/UX Designer'],
      ['Timeline', 'Feb — Mar 2026'],
      ['Core stack', 'Angular · Spring Boot · PostgreSQL · Docker'],
      ['Highlights', 'Video-first catalog · AI recs · Admin CMS'],
    ],
    cover: { video: A('fashionflow-demo.mp4'), poster: A('ff-15.jpg') },
    chapters: [
      {
        id: 'overview', label: 'Overview & vision',
        title: 'Bridging high-fashion lookbooks and seamless online retail.',
        blocks: [
          { t: 'p', html: 'FashionFlow is a modern, editorial-grade e-commerce platform. Traditional online apparel stores rely on static photography, which often fails to convey <strong>garment drape, fabric movement and real-world fit</strong> — leading to buyer hesitation and high return rates.' },
          { t: 'p', html: 'FashionFlow replaces static product imagery with a <strong>video-first shopping architecture</strong>. From the ambient, voiceover-guided landing gateway to silent runway loops across catalog cards, recommendation carousels and admin dashboards, every touchpoint feels alive, tactile and responsive.' },
        ],
      },
      {
        id: 'research', label: 'Research & purpose',
        title: 'Why static photos aren’t enough.',
        blocks: [
          { t: 'ch', labels: ['The problem', 'The purpose'], items: [
            { a: 'Photos hide how clothes behave', ad: 'Shoppers can’t see drape, movement or fit, so they hesitate to buy and many purchases come back.', b: 'Let every product move', bd: 'Show garments the way a runway or lookbook does: in motion, on a body, from several angles.' },
          ]},
          { t: 'h3', text: 'Design goals' },
          { t: 'cards', cols: 3, items: [
            { ic: '1', title: 'Motion is the hero', text: 'The UI stays quiet so garment movement is the focal point.' },
            { ic: '2', title: 'Less friction', text: 'Fewer steps between seeing a product and adding it to the cart.' },
            { ic: '3', title: 'Accessible everywhere', text: 'EN / FR / AR with RTL, across 4K desktops, tablets and phones.' },
          ]},
        ],
      },
      {
        id: 'challenge', label: 'Challenge & solution',
        title: 'Three UX problems, three answers.',
        blocks: [
          { t: 'ch', items: [
            { a: 'Photos can’t show fit or movement', ad: 'Shoppers hesitate because a still image hides how a garment drapes and moves on a body.', b: 'Video on every product', bd: 'Silent, looping runway videos on catalog cards, product pages, recommendations and even the admin dashboard.' },
            { a: 'Too many steps to buy', ad: 'Opening a product page, choosing a size and adding to bag takes three clicks and breaks browsing flow.', b: 'Hover quick-shop', bd: 'Hovering a card reveals the sizes and an “Add to bag” button — one click, without leaving the catalog.' },
            { a: 'Admins juggle heavy media', ad: 'Uploading large videos is slow and error-prone, and broken files would break the storefront.', b: 'A guided upload flow', bd: 'Drag-and-drop previews, MP4/WebM/MOV only, 200 MB limit, then the product is published atomically.' },
          ]},
        ],
      },
      {
        id: 'requirements', label: 'Requirements',
        title: 'Three levels: the shopper and admin, the platform, the code.',
        blocks: [
          { t: 'p', html: 'The requirements behind the product, at three levels: what <strong>users</strong> need, what the whole <strong>system</strong> must do across devices, network and services, and the <strong>software</strong> rules precise enough to build and test against.' },
          { t: 'h3', text: 'User requirements (URS) — what people need' },
          { t: 'table', head: ['ID', 'As a…', 'I need to…'], rows: [
            ['UR-1', 'Shopper', 'see clothes in motion (video) rather than in still photos before I buy'],
            ['UR-2', 'Shopper', 'filter and sort the catalogue, pick a size, and buy without creating friction at checkout'],
            ['UR-3', 'Shopper', 'get suggestions that match my taste, and use the store in English, French or Arabic'],
            ['UR-4', 'Store admin', 'add products with several videos, manage categories, orders and users from one dashboard'],
            ['UR-5', 'Shopper', 'trust that my account and payment are secure'],
          ]},
          { t: 'h3', text: 'System requirements (SyRS) — what the whole system must do' },
          { t: 'table', head: ['ID', 'Requirement'], rows: [
            ['SyR-1', 'Three services — Angular web app, Spring Boot REST API, Python AI engine — sharing one PostgreSQL database.'],
            ['SyR-2', 'Stripe for payments; a payment webhook confirms each order.'],
            ['SyR-3', 'Each service is packaged as a Docker image and published by the CI/CD pipeline; Kubernetes manifests describe production.'],
            ['SyR-4', 'Uploaded media is stored on the server under random file names and served as static resources.'],
            ['SyR-5', 'Every push runs the automated tests of all three services before images are published.'],
          ]},
          { t: 'h3', text: 'Software requirements (SRS) — what the code must do' },
          { t: 'table', head: ['ID', 'Type', 'Requirement'], rows: [
            ['SR-1', 'Security', 'Issue signed JWT access and refresh tokens; reject expired, forged or foreign tokens; separate USER and ADMIN routes.'],
            ['SR-2', 'Functional', 'Compute the order total on the server and reserve stock atomically, refusing the order if any item is out of stock.'],
            ['SR-3', 'Functional', 'Accept only valid sizes; mark an order PAID only when the Stripe webhook confirms it.'],
            ['SR-4', 'Security', 'Accept video uploads only in MP4, WebM or MOV, up to 200 MB, renamed to a random UUID.'],
            ['SR-5', 'Functional', 'Recommend products from purchase history; fall back to trending products for new users or when the model is not ready.'],
            ['SR-6', 'Usability', 'Keep the bag across page reloads and silently refresh the session on a 401 before asking the user to log in again.'],
            ['SR-7', 'Maintainability', 'Covered by 69 automated tests (JUnit 5, pytest, Jasmine) run on every push.'],
          ]},
        ],
      },
      {
        id: 'sitemap', label: 'Site map',
        title: 'A storefront for shoppers, a back-office for admins.',
        blocks: [
          { t: 'sitemap', root: 'FashionFlow', children: [
            { label: 'Landing gateway', children: ['Blurred hero video', 'Click to Enter', 'Welcome voiceover'] },
            { label: 'Home', children: ['Featured collection', 'New arrivals', 'Picked for you'] },
            { label: 'Categories', children: ['Formal', 'Casual', 'Traditional', 'Sport', 'Accessories'] },
            { label: 'Catalog', accent: true, children: ['Filters & price', 'Sort', 'Video cards', 'Hover quick-shop'] },
            { label: 'Product', children: ['Video variants', 'Ratings', 'Similar products'] },
            { label: 'Checkout', accent: true, children: ['Shipping', 'Payment', 'Confirmation'] },
            { label: 'Account', children: ['Log in / Google', 'Order history', 'EN · FR · AR'] },
            { label: 'Admin panel', children: ['Dashboard', 'Products + video upload', 'Categories', 'Orders', 'Users'] },
          ]},
        ],
      },
      {
        id: 'userflow', label: 'User flows',
        title: 'From first glance to order — and back-office.',
        blocks: [
          { t: 'userflow', title: 'Flow 1 — Discover and add to bag', legend: true, steps: [
            { label: 'Landing', type: 'start' }, { label: 'Click to Enter', type: 'action' }, { label: 'Home', type: 'screen' }, { label: 'Category', type: 'screen' },
            { label: 'Catalog', type: 'screen' }, { label: 'Hover a card', type: 'action' }, { label: 'Size in stock?', type: 'decision' }, { label: 'Add to bag', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 2 — Checkout', steps: [
            { label: 'Bag', type: 'start' }, { label: 'Shipping details', type: 'screen' }, { label: 'Payment', type: 'screen' }, { label: 'Paid?', type: 'decision' },
            { label: 'Order confirmed', type: 'screen' }, { label: 'View my orders', type: 'action' }, { label: 'Order history', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 3 — Admin publishes a product', steps: [
            { label: 'Admin log in', type: 'start' }, { label: 'Products', type: 'screen' }, { label: 'Add product', type: 'action' }, { label: 'Drop videos', type: 'action' },
            { label: 'Format & size OK?', type: 'decision' }, { label: 'Publish', type: 'action' }, { label: 'Live in catalog', type: 'start' },
          ]},
        ],
      },
      {
        id: 'wireframes', label: 'Wireframes',
        title: 'Lo-fi wireframes, designed in Figma.',
        blocks: [
          { t: 'p', html: 'Before any colour or video, I designed the whole shopping journey as greyscale wireframes in <strong>Figma</strong>: two versions of the landing page (guest and signed-in), the catalog with its filters, the product page, authentication, a three-step checkout and the orders page.' },
          { t: 'longpage', items: [
            { src: A('ff-fig-landing_guest-full.png'), title: 'Landing — guest', cap: 'full page · hover to scroll, click to open' },
            { src: A('ff-fig-landing_user-full.png'), title: 'Landing — signed in', cap: 'adds a personalised “Picked for you” row' },
          ]},
          { t: 'gal', cols: 4, items: [
            { src: A('ff-fig-catalog.png'), title: 'Catalog' }, { src: A('ff-fig-product_detail.png'), title: 'Product detail' },
            { src: A('ff-fig-login.png'), title: 'Log in' }, { src: A('ff-fig-register.png'), title: 'Register' },
            { src: A('ff-fig-livraison.png'), title: 'Checkout · delivery' }, { src: A('ff-fig-paiement.png'), title: 'Checkout · payment' },
            { src: A('ff-fig-confirmation.png'), title: 'Checkout · confirmation' }, { src: A('ff-fig-order.png'), title: 'Orders' },
          ]},
          { t: 'h3', text: 'Wireframe user flow' },
          { t: 'p', html: 'The same Figma wireframes, linked in the order a shopper moves through them. Orange boxes mark what they click; arrows show where it leads.' },
          { t: 'fig', src: A('ff-flow-figma.png'), title: 'Wireframe user flow', cap: 'landing → catalog → product → Add to Bag → log in → delivery → payment → confirmation → orders' },
        ],
      },
      {
        id: 'design', label: 'UI/UX design',
        title: 'Editorial visual identity & spatial hierarchy.',
        blocks: [
          { t: 'h3', text: 'High-contrast minimalism' },
          { t: 'swatches', items: [
            { hex: '#141416', fg: '#fff', title: 'Deep obsidian', text: 'Surfaces that let motion stand out' },
            { hex: '#FAFAFA', fg: '#141416', label: 'Neutral white', title: 'Crisp whites', text: 'Text and structure' },
            { hex: '#E5B109', fg: '#141416', title: 'Gold accent', text: 'Ratings and status highlights' },
          ]},
          { t: 'p', html: '<strong>Typography & readability:</strong> a geometric sans-serif hierarchy with uppercase tracked eyebrow labels, condensed display headlines, and tabular numerals for prices and ratings, so dynamic updates never shift the layout.' },
          { t: 'h3', text: 'Sensory onboarding & motion choreography' },
          { t: 'cards', cols: 3, items: [
            { ic: 'expand', title: 'Interactive entry gateway', text: 'A blurred hero stage with a deliberate “Click to Enter” that lifts the veil and triggers a welcome voiceover, while background footage stays muted.' },
            { ic: 'video', title: 'Silent autoplay video grid', text: 'Hardware-accelerated, muted looping HTML5 video with object-fit cover framing, like a luxury digital lookbook.' },
            { ic: 'repeat', title: 'Viewport-aware carousels', text: 'Sliders measure scrollWidth against clientWidth live instead of assuming fixed pixels.' },
          ]},
          { t: 'h3', text: 'Frictionless micro-interactions & i18n' },
          { t: 'cards', cols: 3, items: [
            { ic: '3→1', title: 'Hover-triggered quick-shop', text: 'Hovering a card reveals XS–XXL sizes and instant “Add to Cart” feedback — from three clicks to one.' },
            { ic: '◉', title: 'Multi-variant video switcher', text: 'Dot indicators and thumbnail strips switch angles and styling videos with no page reload.' },
            { ic: 'ع', title: 'Full RTL/LTR support', text: '@ngx-translate/core with directional CSS mirroring across English, French and Arabic.' },
          ]},
        ],
      },
      {
        id: 'hifi', label: 'Hi-fi screen flow',
        title: 'The final storefront, click by click.',
        blocks: [
          { t: 'fig', src: A('ff-flow-hifi.png'), title: 'Hi-fi user flow', cap: 'Log in → Shop now → Casual Wear → Add to bag → Payment → Pay → View my orders' },
          { t: 'screenflow', title: 'Shopper journey', items: [
            { src: A('ff-15.jpg'), title: 'Landing gateway' }, { src: A('ff-home.jpg'), title: 'Home' }, { src: A('ff-100.jpg'), title: 'Categories' },
            { src: A('ff-catalog.jpg'), title: 'Quick-shop' }, { src: A('ff-130.jpg'), title: 'Payment' }, { src: A('ff-confirmed.jpg'), title: 'Confirmed' }, { src: A('ff-220.jpg'), title: 'Order history' },
          ]},
          { t: 'screenflow', title: 'Admin journey', items: [
            { src: A('ff-admindash.jpg'), title: 'Dashboard' }, { src: A('ff-250.jpg'), title: 'Products' }, { src: A('ff-adminadd.jpg'), title: 'Add product + videos' }, { src: A('ff-280.jpg'), title: 'Orders pipeline' },
          ]},
        ],
      },
      {
        id: 'arch', label: 'Architecture',
        title: 'A decoupled three-tier client–server architecture.',
        blocks: [
          { t: 'p', html: 'Designed for scalability, strict type safety and a clean separation of concerns.' },
          { t: 'table', head: ['Layer', 'Technologies', 'Responsibilities'], rows: [
            ['Frontend SPA', 'Angular standalone components, TypeScript, Signals, RxJS, SCSS, ngx-translate', 'Reactive state with Signals, lazy-loaded routes, custom media components, JWT interceptors, responsive admin dashboards.'],
            ['Backend REST API', 'Java 21, Spring Boot 3, Spring Security, Spring Data JPA, Lombok, Maven', 'Layered controller–service–repository, role-based access (USER / ADMIN), DTO mapping, global exception handling, Spring Cache.'],
            ['Media pipeline', 'Multipart streaming, static resource mapping, MIME validation', '/api/upload/videos endpoint: uploads up to 200 MB, MP4/WebM/MOV only, UUID filename sanitisation.'],
            ['Persistence & infra', 'PostgreSQL, Hibernate, Flyway, Docker & Docker Compose', 'UUID keys, indexed price/timestamp queries, @ElementCollection video URLs, behavioural analytics, containerised deployment.'],
          ]},
        ],
      },
      {
        id: 'eng', label: 'Engineering',
        title: 'Backend and frontend, built together.',
        blocks: [
          { t: 'h3', text: 'Backend — Spring Boot & PostgreSQL' },
          { t: 'cards', cols: 2, items: [
            { title: 'Video-centric domain model', text: 'Product entity refactored to map videos into a dedicated product_videos table linked by UUID foreign keys.' },
            { title: 'Hardened media upload service', text: 'Server-side MIME allow-listing, 200 MB payload limits and collision-free UUID naming.' },
            { title: 'Dynamic filtering & cache eviction', text: 'Paginated multi-criteria queries backed by @Cacheable / @CacheEvict.' },
            { title: 'Stateless JWT security & RBAC', text: 'Admin endpoints guarded with @PreAuthorize("hasRole(\'ADMIN\')") and custom JWT filters.' },
          ]},
          { t: 'h3', text: 'Frontend — Angular Signals & reactive UI' },
          { t: 'cards', cols: 3, items: [
            { title: 'Fine-grained reactivity', text: 'Signals across cards, galleries, ratings and cart state to minimise change detection.' },
            { title: 'Two-step publishing pipeline', text: 'Drag-and-drop video previews; upload via FormData, resolve URLs, then dispatch the product atomically.' },
            { title: 'Telemetry & recommendations', text: 'Views, cart additions and 1–5 star ratings feed “Selected For You” and “Similar Products”.' },
          ]},
          { t: 'chips', items: ['Angular', 'TypeScript', 'Signals', 'RxJS', 'Java 21', 'Spring Boot 3', 'Spring Security', 'PostgreSQL', 'Flyway', 'Docker'] },
          { t: 'h3', text: 'Quality — automated tests on every push' },
          { t: 'p', html: 'Each service has its own test suite, and <strong>GitHub Actions</strong> runs all three in parallel on every push and pull request. Databases, Stripe and Kafka are mocked, so the whole suite runs in seconds. <a href="https://github.com/Oumbarek-Soufiane/fashionflow/actions/workflows/tests.yml" target="_blank" rel="noopener">See the latest test run ↗</a>' },
          { t: 'out', items: [
            { b: '23 tests', s: 'Spring Boot — JUnit 5 + Mockito: JWT security, checkout totals, no overselling, Stripe webhook, upload limits' },
            { b: '22 tests', s: 'AI engine — pytest: recommendation quality, cold-start fallback, training edge cases' },
            { b: '24 tests', s: 'Angular — Jasmine + Karma: Signals cart, route guards, automatic token refresh' },
          ]},
          { t: 'chips', items: ['JUnit 5', 'Mockito', 'pytest', 'Jasmine', 'Karma', 'GitHub Actions CI'] },
          { t: 'h3', text: 'Delivery — from push to container images' },
          { t: 'p', html: 'A second GitHub Actions pipeline turns every push to <code>main</code> into release-ready containers: it tests and builds each service, scans the backend image for vulnerabilities with <strong>Trivy</strong>, then publishes versioned Docker images to <strong>GitHub Container Registry</strong>. The Kubernetes manifests and a rolling-update step with automatic rollback are in place, ready to run as soon as a cluster is connected. <a href="https://github.com/Oumbarek-Soufiane/fashionflow/actions/workflows/ci-cd.yml" target="_blank" rel="noopener">See the pipeline ↗</a>' },
          { t: 'flow', items: [
            { title: 'Push', text: 'Every push to main starts the pipeline' },
            { title: 'Test & build', text: 'Spring Boot, Angular and the AI engine in parallel' },
            { title: 'Scan', text: 'Trivy checks the backend image for known vulnerabilities' },
            { title: 'Publish', text: 'Versioned Docker images on GitHub Container Registry' },
            { title: 'Roll out', text: 'Kubernetes rolling update with auto-rollback, once a cluster is connected' },
          ]},
        ],
      },
      {
        id: 'challenges', label: 'Engineering challenges',
        title: 'Problems I hit, and how I solved them.',
        blocks: [
          { t: 'ch', items: [
            { a: 'Browser autoplay restrictions & audio overlap', ad: 'Browsers block autoplay with sound, and several videos risked playing audio at once.', b: 'Strict muted binding + one audio gesture', bd: '[muted]="true" and playsinline on every video; welcome audio isolated to the explicit entry gesture.' },
            { a: 'Large video payloads & schema migration', ad: 'Videos are heavy, and the schema was built around images.', b: '200 MB multipart + zero-loss migration', bd: 'Media storage decoupled from JSON entities; product_images → product_videos migrated with no data loss.' },
            { a: 'Carousel overflow across viewports', ad: 'Fixed-pixel offset maths broke on different screen sizes.', b: 'Live DOM measurement', bd: 'scrollWidth vs clientWidth via Angular @ViewChild for accurate slide boundaries on any screen.' },
          ]},
        ],
      },
    ],
  },

  /* ============================ SAFESURF ============================ */
  {
    id: 'safesurf',
    title: 'SafeSurf Kids',
    card: 'Real-time nudity & violence detection',
    summary: 'A Chrome extension designed for the Google DeepMind Hackathon: AI checks every image as the page loads, blurs it until it’s safe, and blocks nudity or violence with a clear reason.',
    tag: 'AI · Browser extension',
    cats: ['ai', 'full', 'ux'],
    thumb: { video: A('safesurf.mp4'), poster: A('safesurf.jpg') },
    kicker: 'Case study · AI · Google DeepMind Hackathon',
    h1: ['SafeSurf Kids — an AI shield that ', 'blocks harmful images', ' before children see them'],
    lead: 'A Google Chrome extension designed and built for the <strong>Google DeepMind Hackathon</strong>. It scans every image on a page in real time, keeps it blurred until it’s judged safe, and replaces nudity or violence with a plain-language explanation — with a parent PIN so only adults can turn protection off.',
    meta: [
      ['Role', 'Software Engineer & UX/UI Designer'],
      ['Event', 'Google DeepMind Hackathon · Jan — Feb 2026'],
      ['Stack', 'Chrome Extension · JavaScript · Multimodal AI vision'],
      ['Users', 'Parents and children aged 8–13'],
    ],
    cover: { youtube: '37pTBn7pAAw', poster: A('ss-blocked.jpg') },
    video: 'https://www.youtube.com/watch?v=37pTBn7pAAw',
    chapters: [
      {
        id: 'research', label: 'Research',
        title: 'Harmful images reach children without them looking.',
        blocks: [
          { t: 'p', html: 'Before designing, I looked at published research on what children actually see online. The pattern was consistent: violent and explicit images reach children <strong>accidentally</strong>, through feeds and recommendations — often while they are still in primary school.' },
          { t: 'stats', items: [
            { b: '247 / 247', s: 'children aged 8–17 interviewed for Ofcom all came across violent content online — many first at primary school.', src: 'Ofcom, 2024', href: 'https://www.ofcom.org.uk/online-safety/protecting-children/encountering-violent-online-content-starts-at-primary-school' },
            { b: '15%', s: 'of US teens first saw online pornography at age 10 or younger; the average age was 12.', src: 'Common Sense Media, 2023', href: 'https://www.commonsensemedia.org/press-releases/new-report-reveals-truths-about-how-teens-engage-with-pornography' },
            { b: '58%', s: 'of teens surveyed had come across online pornography accidentally.', src: 'Common Sense Media, 2023', href: 'https://issuu.com/media-house/docs/2022-teens-and-pornography-final-web' },
            { b: '46%', s: 'of parents of teens are extremely or very worried their teen will be exposed to explicit content.', src: 'Pew Research Center, 2022', href: 'https://www.pewresearch.org/?p=8129' },
          ]},
          { t: 'p', html: 'England’s Children’s Commissioner reached the same conclusion: violent content is being <strong>served up to children</strong> by platforms rather than sought out by them — some as young as six. Website blocklists can’t solve that, because the harmful picture sits on an otherwise ordinary page.' },
        ],
      },
      {
        id: 'personas', label: 'Personas',
        title: 'Who SafeSurf is for.',
        blocks: [
          { t: 'p', html: 'Three proto-personas built from the research above. They are <strong>composites, not real individuals</strong> — each one combines the behaviours and worries the studies describe.' },
          { t: 'personas', items: [
            { name: 'Nadia', age: 38, role: 'Mother of two (8 and 11) · works full-time', quote: 'I can’t sit next to them every time they open a browser.',
              goals: ['Protection that stays on by itself', 'Simple setup, no technical skills', 'Know what was blocked and why'],
              pains: ['Blocking whole sites also blocks school resources', 'Kids switch settings off', 'Can’t see what they actually saw'],
              help: 'A parent PIN locks protection on, and the dashboard shows how many images were scanned and blocked.',
              evidence: 'Explicit content ranks among parents’ top worries about teens on social media (Pew, 2022).' },
            { name: 'Yassine', age: 10, role: 'Primary school pupil · browses videos and feeds', quote: 'I wasn’t looking for it — it just showed up.',
              goals: ['Watch videos and browse for school and fun', 'Not be scared by what appears'],
              pains: ['Violent clips appear in feeds without warning', 'Feels upset but rarely tells anyone', 'No control over what is suggested'],
              help: 'Images stay blurred until the AI clears them, so a violent picture never reaches the screen.',
              evidence: 'Children described violent content as “unavoidable” and said they felt they had no control over it (Ofcom, 2024).' },
            { name: 'Lina', age: 13, role: 'Middle-school student · researches homework online', quote: 'I don’t want to see that stuff — I just want to do my homework.',
              goals: ['Use normal websites without surprises', 'Keep some independence online'],
              pains: ['Explicit images pop up on unrelated pages', 'Full-site blocking gets in the way of homework'],
              help: 'Only the harmful image is replaced, with a calm explanation — the rest of the page keeps working.',
              evidence: 'More than half of teens first saw pornography by age 13, and much exposure is accidental (Common Sense Media, 2023).' },
          ]},
          { t: 'sources', items: [
            { title: 'Encountering violent online content starts at primary school', pub: 'Ofcom, March 2024', href: 'https://www.ofcom.org.uk/online-safety/protecting-children/encountering-violent-online-content-starts-at-primary-school' },
            { title: 'New report reveals truths about how teens engage with pornography', pub: 'Common Sense Media, 2023', href: 'https://www.commonsensemedia.org/press-releases/new-report-reveals-truths-about-how-teens-engage-with-pornography' },
            { title: 'Teens and Pornography (full report)', pub: 'Common Sense Media, 2022', href: 'https://issuu.com/media-house/docs/2022-teens-and-pornography-final-web' },
            { title: 'Parents of teens and social media concerns', pub: 'Pew Research Center, 2022', href: 'https://www.pewresearch.org/?p=8129' },
            { title: 'Children see violent pornography by accident, via social media and as young as six', pub: 'Children’s Commissioner for England, 2025', href: 'https://www.childrenscommissioner.gov.uk/news-and-blogs/press-notice-children-see-violent-pornography-by-accident-via-social-media-and-as-young-as-six-new-research-from-the-childrens-commissioner-reveals' },
          ]},
        ],
      },
      {
        id: 'problem', label: 'Problem & solution',
        title: 'Filter the image, not the website.',
        blocks: [
          { t: 'quote', text: '“How can the browser protect children from harmful images on any page, in real time, without parents having to block entire websites?”' },
          { t: 'ch', items: [
            { a: 'Harm hides on ordinary pages', ad: 'Blocklists and keyword filters judge the website, not the picture, so they miss harmful images on safe sites and over-block useful ones.', b: 'Judge every image with AI', bd: 'A multimodal vision model checks each image for nudity and violence as the page loads.' },
            { a: 'A split second is enough', ad: 'If an image is checked after it appears, the child has already seen it.', b: 'Safe by default', bd: 'Images are blurred immediately and only revealed once they are cleared.' },
            { a: 'Children switch protection off', ad: 'Settings a child can change offer little real protection.', b: 'A parent PIN', bd: 'Pausing protection requires the parent’s PIN; a paused state is shown clearly in red.' },
          ]},
        ],
      },
      {
        id: 'requirements', label: 'Requirements',
        title: 'Three levels: the parent and child, the extension, the code.',
        blocks: [
          { t: 'p', html: 'The requirements behind the product, at three levels: what <strong>users</strong> need, what the whole <strong>system</strong> must do across devices, network and services, and the <strong>software</strong> rules precise enough to build and test against.' },
          { t: 'h3', text: 'User requirements (URS) — what people need' },
          { t: 'table', head: ['ID', 'As a…', 'I need to…'], rows: [
            ['UR-1', 'Parent', 'protect my child from nudity and violence on any website, not only on blocked sites'],
            ['UR-2', 'Parent', 'set a PIN so my child cannot switch the protection off'],
            ['UR-3', 'Parent', 'see how many images were scanned and blocked'],
            ['UR-4', 'Child', 'keep browsing normally: safe images appear, only harmful ones are hidden, with a short reason'],
            ['UR-5', 'Parent', 'pause protection when I am browsing myself, and turn it back on easily'],
          ]},
          { t: 'h3', text: 'System requirements (SyRS) — what the whole system must do' },
          { t: 'table', head: ['ID', 'Requirement'], rows: [
            ['SyR-1', 'A Chrome extension (popup, content script, background worker) plus a Node.js backend.'],
            ['SyR-2', 'The backend sends each image, video or text to a multimodal AI model and returns a verdict with a reason.'],
            ['SyR-3', 'The PIN and settings are stored in Chrome’s own storage; no account or personal data is collected.'],
            ['SyR-4', 'The backend limits each client’s request rate to protect the AI quota.'],
            ['SyR-5', 'Every push runs the automated tests of the backend and the popup.'],
          ]},
          { t: 'h3', text: 'Software requirements (SRS) — what the code must do' },
          { t: 'table', head: ['ID', 'Type', 'Requirement'], rows: [
            ['SR-1', 'Safety', 'Blur every image as soon as the page loads and reveal it only after a SAFE verdict.'],
            ['SR-2', 'Functional', 'Show a BLOCKED card with the reason for unsafe images; block unsafe videos.'],
            ['SR-3', 'Security', 'Require a PIN of at least 4 digits, entered twice, at setup; require the correct PIN to pause protection.'],
            ['SR-4', 'Functional', 'Moderate text by severity, matching whole words only (no false positives inside longer words).'],
            ['SR-5', 'Reliability', 'Accept at most 30 image checks per minute per client and answer 429 beyond that.'],
            ['SR-6', 'Reliability', 'Return a clear error when the AI is rate-limited or answers with something that is not a verdict.'],
            ['SR-7', 'Maintainability', 'Covered by 38 automated tests (Jest, Supertest, React Testing Library) run on every push.'],
          ]},
        ],
      },
      {
        id: 'sitemap', label: 'Extension map',
        title: 'Two surfaces: the parent’s popup and the child’s page.',
        blocks: [
          { t: 'sitemap', root: 'SafeSurf Kids', children: [
            { label: 'Parent popup', accent: true, children: ['Set up parent PIN', 'Protection status', 'Pause (PIN required)', 'Resume protection', 'Scan & block counters'] },
            { label: 'On the page', accent: true, children: ['Blur on load', '“Scanning…” badge', 'Reveal safe images', 'BLOCKED card + reason', 'Video blocking'] },
            { label: 'Background', children: ['Send image to AI model', 'Verdict + reason', 'Update counters'] },
          ]},
        ],
      },
      {
        id: 'userflow', label: 'User flows',
        title: 'One flow for parents, one for children.',
        blocks: [
          { t: 'userflow', title: 'Flow 1 — Parent sets up protection', legend: true, steps: [
            { label: 'Open SafeSurf', type: 'start' }, { label: 'Set parent PIN', type: 'screen' }, { label: 'Enter & confirm PIN', type: 'action' },
            { label: 'PINs match?', type: 'decision' }, { label: 'You are protected', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 2 — Child browses (automatic)', steps: [
            { label: 'Page loads', type: 'start' }, { label: 'Images blurred', type: 'screen' }, { label: 'AI checks each image', type: 'action' },
            { label: 'Safe?', type: 'decision' }, { label: 'Reveal  /  BLOCKED + reason', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 3 — Parent pauses and resumes', steps: [
            { label: 'Dashboard', type: 'start' }, { label: 'Pause protection', type: 'action' }, { label: 'Parent PIN required', type: 'screen' },
            { label: 'PIN correct?', type: 'decision' }, { label: 'Protection paused', type: 'screen' }, { label: 'Enable protection', type: 'action' }, { label: 'Protected again', type: 'start' },
          ]},
        ],
      },
      {
        id: 'wireframes', label: 'Lo-fi wireframes',
        title: 'Lo-fi: the states that matter.',
        blocks: [
          { t: 'p', html: 'Greyscale wireframes of every state — the unprotected feed, the parent popup in each mode, and the image as it moves from blurred to revealed or blocked.' },
          { t: 'gal', cols: 4, items: [
            { src: A('ss-wf-feed.png'), title: 'Feed — unprotected' }, { src: A('ss-wf-pin.png'), title: 'Set parent PIN' }, { src: A('ss-wf-dash.png'), title: 'You are protected' }, { src: A('ss-wf-unlock.png'), title: 'Parent PIN required' },
            { src: A('ss-wf-paused.png'), title: 'Protection paused' }, { src: A('ss-wf-scan.png'), title: 'Scanning (blurred)' }, { src: A('ss-wf-safe.png'), title: 'Safe — revealed' }, { src: A('ss-wf-blocked.png'), title: 'Unsafe — blocked' },
          ]},
          { t: 'h3', text: 'Wireframe user flow' },
          { t: 'p', html: 'Orange boxes mark what the parent clicks; from the scanning state the flow branches to “safe” or “blocked”.' },
          { t: 'fig', src: A('ss-flow-wireframe.png'), title: 'Wireframe user flow', cap: 'feed → set PIN → protected → PIN to pause → paused → scanning → revealed or blocked' },
        ],
      },
      {
        id: 'design', label: 'UX/UI design',
        title: 'A calm, trustworthy shield for families.',
        blocks: [
          { t: 'p', html: 'The popup is the parent’s control centre, so it communicates <strong>one state at a glance</strong>: indigo and a shield for “protected”, coral and a warning for “paused”. The page side is designed for children: a soft blur instead of a shocking image, and a calm explanation instead of an error.' },
          { t: 'swatches', items: [
            { hex: '#4B4CE7', fg: '#fff', title: 'Indigo', text: 'Trust and calm — protection is on' },
            { hex: '#F8FAFC', fg: '#1e1e2e', label: 'Soft white', title: 'Soft white', text: 'Clean background for counters' },
            { hex: '#FF6B5E', fg: '#fff', title: 'Alert coral', text: 'Paused state and blocked content only' },
          ]},
          { t: 'cards', cols: 3, items: [
            { ic: 'shield', title: 'Status first', text: 'A big “You are Protected” or “Protection Paused” headline with one primary action.' },
            { ic: 'lock', title: 'Friction for adults only', text: 'A PIN to pause, and a clear warning while paused — children browse normally.' },
            { ic: 'eye', title: 'Explain, don’t shock', text: 'Blocked images are replaced with a short reason a child can understand.' },
          ]},
        ],
      },
      {
        id: 'hifi', label: 'Hi-fi screen flow',
        title: 'The final extension, click by click.',
        blocks: [
          { t: 'fig', src: A('ss-flow-hifi.png'), title: 'Hi-fi user flow', cap: 'extension icon → Set PIN & Continue → Pause protection → Unlock → Enable protection → scanning → revealed or blocked' },
          { t: 'screenflow', title: 'Parent popup', items: [
            { src: A('ss-pin.jpg'), title: 'Set parent PIN' }, { src: A('ss-popup.jpg'), title: 'You are protected' }, { src: A('ss-unlock.jpg'), title: 'PIN required' }, { src: A('ss-paused.jpg'), title: 'Protection paused' },
          ]},
          { t: 'screenflow', title: 'What the child sees', items: [
            { src: A('ss-feed.jpg'), title: 'Before: violent image' }, { src: A('ss-blur.jpg'), title: 'Blurred while scanning' }, { src: A('ss-safe.jpg'), title: 'Safe image revealed' },
            { src: A('ss-blocked.jpg'), title: 'Image blocked' }, { src: A('ss-blockedvid.jpg'), title: 'Video blocked' },
          ]},
        ],
      },
      {
        id: 'eng', label: 'Engineering',
        title: 'Built in a hackathon, for the Google DeepMind Hackathon.',
        blocks: [
          { t: 'p', html: 'SafeSurf was designed and built for the <strong>Google DeepMind Hackathon</strong> event, where I presented it live. The goal was to prove that a multimodal AI model can protect children at the level of a single image, fast enough to feel instant.' },
          { t: 'ch', labels: ['The problem', 'The solution'], items: [
            { a: 'Children see harmful images by accident', ad: 'Violent and explicit pictures appear on ordinary pages, and site-level blocking can’t catch them.', b: 'Real-time, image-level AI filtering', bd: 'Every image (and video) is blurred, checked by a vision model, then revealed or blocked with a reason — protected by a parent PIN.' },
          ]},
          { t: 'table', head: ['Part', 'Responsibility'], rows: [
            ['Content script', 'Runs on the page: finds images and videos, blurs them, shows the “Scanning…” badge, then reveals them or swaps in the BLOCKED card.'],
            ['Service worker', 'Background logic: sends each image to the multimodal AI vision model and returns a verdict and a short reason.'],
            ['Popup UI', 'Parent dashboard: PIN setup, protection status, PIN-protected pause and resume, scan and block counters.'],
          ]},
          { t: 'p', html: 'Version control and collaboration were managed with <strong>Git &amp; GitHub</strong>, and a dedicated demo page (Nature Lover, Travel Guide, News Alert posts) made the behaviour easy to show live to the judges.' },
          { t: 'h3', text: 'Quality — tested like a product, not a demo' },
          { t: 'p', html: 'After the hackathon I added automated tests to both versions of the extension. The AI model and the network are mocked, so the tests are fast, free and need no API key, and <strong>GitHub Actions</strong> runs them on every push. <a href="https://github.com/Oumbarek-Soufiane/nudity-violence_detection_extenstion_video_image/actions/workflows/tests.yml" target="_blank" rel="noopener">See the latest test run ↗</a>' },
          { t: 'out', items: [
            { b: '38 tests', s: 'across the image-only and image + video versions' },
            { b: 'API', s: 'Jest + Supertest: verdict parsing, video processing, text moderation, rate limiting, error paths' },
            { b: 'Popup', s: 'React Testing Library: parental PIN setup, PIN-protected pause, counters' },
          ]},
          { t: 'chips', items: ['Chrome Extension', 'JavaScript', 'Service Worker', 'Multimodal AI', 'Jest', 'Supertest', 'React Testing Library', 'GitHub Actions CI', 'Git', 'GitHub'] },
        ],
      },
      {
        id: 'infra', label: 'AI infrastructure',
        title: 'From an API call per image to a moderation service.',
        blocks: [
          { t: 'p', html: 'The hackathon version sent <strong>every image</strong> to a paid multimodal API. After the event I rebuilt the back end as a production-style inference service: open-source models answer most images on a plain CPU, and the paid API only sees the images they are unsure about.' },
          { t: 'flow', items: [
            { title: 'Cache', text: 'Images seen before (logos, avatars) are answered instantly from a shared Redis cache' },
            { title: 'Coalesce', text: 'Identical images arriving together share one analysis' },
            { title: 'Batch', text: 'Up to 16 images share one model run; a full queue answers “busy” instead of slowing down' },
            { title: 'Local models', text: 'NudeNet for nudity and CLIP for violence, both ONNX on CPU' },
            { title: 'Second opinion', text: 'Only uncertain images go to Gemini; if it is down, the image stays blurred' },
          ]},
          { t: 'h3', text: 'Measured, not guessed' },
          { t: 'p', html: 'Every change runs a benchmark in CI against the real Docker image: 200 everyday photos, 16 clients at once, a 4-core machine with no GPU.' },
          { t: 'table', head: ['Set-up', 'Throughput', 'Median latency', 'Decided without paid API'], rows: [
            ['One image at a time (baseline)', '6.8 images/s', '2.32 s', '84%'],
            ['Micro-batching', '13.3 images/s (2×)', '1.17 s', '82%'],
            ['Batching + cache, images seen 3×', '39 images/s (5.7×)', '33 ms', '84%'],
          ]},
          { t: 'out', items: [
            { b: '2×', s: 'throughput from batching on the same CPU' },
            { b: '33 ms', s: 'median answer for images seen before' },
            { b: '84%', s: 'of everyday photos decided without a paid API call' },
          ]},
          { t: 'p', html: 'One honest result: <strong>1–2% of everyday photos were blocked by mistake</strong>, because the thresholds are untuned starting points. Tuning them on labelled data, or sending borderline violence scores to the second opinion, is the next step. <a href="https://github.com/Oumbarek-Soufiane/nudity-violence_detection_extenstion_video_image/tree/main/moderation-service" target="_blank" rel="noopener">Code, benchmark and limits ↗</a>' },
          { t: 'h3', text: 'Built to run in production' },
          { t: 'p', html: 'Prometheus metrics and a live dashboard show latency, batch sizes, cache hits and paid calls. The service ships as a Docker image through CI/CD, with Kubernetes manifests that autoscale from 2 to 8 replicas, take a pod out of rotation while its queue is full, and run without root. Image URLs that point to private addresses are refused, so the service cannot be used to reach internal systems. 55 automated tests cover the pipeline.' },
          { t: 'chips', items: ['Python', 'FastAPI', 'ONNX Runtime', 'NudeNet', 'CLIP', 'Redis', 'Prometheus', 'Docker', 'Kubernetes', 'GitHub Actions'] },
        ],
      },
      {
        id: 'outcome', label: 'Outcome',
        title: 'Presented at the Google DeepMind Hackathon.',
        blocks: [
          { t: 'out', items: [
            { b: 'Real time', s: 'Images and videos checked as the page loads' },
            { b: 'Image-level', s: 'Blocks the picture, not the whole site' },
            { b: 'Parent PIN', s: 'Only adults can pause protection' },
          ]},
          { t: 'h3', text: 'Next steps' },
          { t: 'cards', cols: 3, items: [
            { title: 'Per-child profiles', text: 'Different sensitivity levels by age.' },
            { title: 'Privacy', text: 'Explore on-device models so images never leave the browser.' },
            { title: 'Usability testing', text: 'Test the popup with parents and the blocked state with children.' },
          ]},
        ],
      },
    ],
  },

  /* ============================ GOLDENHOUR AI ============================ */
  {
    id: 'goldenhour',
    title: 'GoldenHour AI',
    card: 'Multi-agent triage for time-critical emergencies',
    summary: 'A healthcare AI agent built for the Prompt Opinion “Agents Assemble” hackathon on Devpost: it reads patients’ FHIR records, counts down each patient’s golden-hour window, ranks the emergency queue and matches patients to free beds.',
    tag: 'AI · Agents · Healthcare',
    cats: ['ai', 'full'],
    thumb: { img: A('goldenhour.jpg') },
    kicker: 'Case study · AI agents · Devpost hackathon',
    h1: ['GoldenHour AI — helping emergency teams ', 'beat the clock', ' when every minute counts'],
    lead: 'Built for the <strong>Agents Assemble: The Healthcare AI Endgame</strong> hackathon by Prompt Opinion on Devpost (2026). GoldenHour AI is an agent that plugs into the Prompt Opinion platform, reads patients’ <strong>FHIR R4</strong> records and tells the care team who needs treatment first, how many minutes are left in each golden-hour window, and which bed is free.',
    meta: [
      ['Role', 'AI / Software Engineer'],
      ['Event', 'Prompt Opinion hackathon · Devpost · 2026'],
      ['Stack', 'TypeScript · Google ADK · A2A · FHIR R4 · Gemini'],
      ['Code', '<a href="https://github.com/Oumbarek-Soufiane/GoldenHour-AI-hackathon" target="_blank" rel="noopener">GitHub repository</a>'],
    ],
    cover: { youtube: 'oFU3HVjDvcs', poster: A('goldenhour.jpg') },
    video: 'https://www.youtube.com/watch?v=oFU3HVjDvcs',
    chapters: [
      {
        id: 'problem', label: 'Problem',
        title: 'In an emergency, the clock decides.',
        blocks: [
          { t: 'p', html: 'For conditions like heart attack, stroke and sepsis, treatment works best inside a short window — the <strong>golden hour</strong>. When the emergency department is full, staff have to track every patient’s window, watch their vitals and find a free bed at the same time.' },
          { t: 'quote', text: '“Which patient must be treated first, how much time is left, and where can they go — right now?”' },
        ],
      },
      {
        id: 'windows', label: 'Golden-hour windows',
        title: 'Each condition has its own countdown.',
        blocks: [
          { t: 'table', head: ['Condition', 'Window coded in the agent', 'Intervention'], rows: [
            ['Heart attack (STEMI)', '90 minutes', 'Door-to-balloon PCI'],
            ['Ischemic stroke', '270 minutes', 'tPA thrombolysis eligibility'],
            ['Sepsis', '60 minutes', 'Antibiotics + fluid resuscitation bundle'],
          ]},
          { t: 'p', html: 'From the time of onset or arrival, the agent returns the minutes left, the share of the window already used and the required intervention.' },
        ],
      },
      {
        id: 'agent', label: 'How it works',
        title: 'One question in, a ranked answer out.',
        blocks: [
          { t: 'flow', items: [
            { title: 'Prompt Opinion', text: 'The clinician asks a question in the platform' },
            { title: 'A2A request', text: 'FHIR credentials travel in message metadata, never in the prompt' },
            { title: 'Orchestrator', text: 'Routes the question to the healthcare agent' },
            { title: 'Healthcare agent', text: 'Calls tools on the patient’s FHIR R4 record' },
            { title: 'Answer', text: 'Priority, time left, next action, free bed' },
          ]},
          { t: 'p', html: 'The project starts from Prompt Opinion’s TypeScript agent starter (Google ADK, A2A protocol, FHIR context hook). On top of it I added the golden-hour logic as new tools for the healthcare agent.' },
        ],
      },
      {
        id: 'tools', label: 'Agent tools',
        title: 'Eight tools added for triage.',
        blocks: [
          { t: 'cards', cols: 2, items: [
            { title: 'Priority score', text: 'Classifies each patient into a triage tier from their conditions.' },
            { title: 'Golden-hour status', text: 'Minutes left, urgency level and required intervention.' },
            { title: 'Deterioration trend', text: 'Reads recent vitals to spot a patient getting worse.' },
            { title: 'Care gaps', text: 'Flags missing orders or follow-ups in the record.' },
            { title: 'Multi-patient queue', text: 'Ranks several patients by priority and time left.' },
            { title: 'Triage summary', text: 'A short handoff summary for the care team.' },
            { title: 'Available rooms', text: 'Finds free beds and their care tier in the FHIR data.' },
            { title: 'Crisis insights', text: 'Automates clinical handoffs during staff shortages.' },
          ]},
        ],
      },
      {
        id: 'data', label: 'Test data',
        title: 'A realistic emergency department in FHIR.',
        blocks: [
          { t: 'p', html: 'To demo the agent I wrote a FHIR transaction bundle with <strong>6 patients</strong> (stroke, heart attack, sepsis and less urgent cases), their conditions and medication orders, and <strong>6 rooms</strong> from resuscitation bays (tier 1) to a fast-track chair (tier 4).' },
          { t: 'chips', items: ['TypeScript', 'Node.js', 'Google ADK', 'A2A protocol', 'FHIR R4', 'Gemini', 'Docker', 'Google Cloud Run'] },
        ],
      },
      {
        id: 'outcome', label: 'Outcome',
        title: 'Submitted with a recorded demo.',
        blocks: [
          { t: 'out', items: [
            { b: '3 conditions', s: 'With their own golden-hour countdown' },
            { b: '8 tools', s: 'Added to the healthcare agent' },
            { b: '0 credentials', s: 'In the prompt: FHIR access stays in metadata' },
          ]},
        ],
      },
    ],
  },

  /* ============================ BRAINSTRADA ============================ */
  {
    id: 'brainstrada',
    title: 'BrainStrada',
    card: 'E-learning platform · redesign & design system',
    summary: 'An e-learning platform redesigned end to end with its own design system: discover a course, buy it, learn, pass the module quiz and earn a certificate.',
    tag: 'UX/UI design',
    cats: ['ux'],
    thumb: { video: A('brainstrada.mp4'), poster: A('brainstrada.jpg') },
    kicker: 'Case study · UX/UI redesign · Design system · Figma',
    h1: ['BrainStrada — ', 'build the skills', ' your career needs'],
    lead: 'An e-learning website with 100+ courses taught by working professionals. I redesigned the whole product in Figma — a calm, professional interface built on a design system — and designed the complete learner journey, from the first visit to the certificate.',
    meta: [
      ['Role', 'UX/UI Designer'],
      ['Tool', 'Figma (variables, components, prototype)'],
      ['Platform', 'Responsive web application'],
      ['Scope', 'Design system · 13 screens · checkout · quiz · certificate'],
    ],
    cover: { video: A('brainstrada-demo.mp4'), poster: A('bs2-hero.jpg') },
    chapters: [
      {
        id: 'overview', label: 'Overview',
        title: 'Learn, prove it, move forward.',
        blocks: [
          { t: 'p', html: 'BrainStrada is for people who want <strong>practical skills that help their career</strong> — design, development and digital marketing — taught by people who do the work. The product has to make three things easy: choosing the right course, staying motivated until the end, and showing what you learned.' },
          { t: 'fig', src: A('bs2-hero.jpg'), title: 'Landing', cap: '“Build the skills your career needs.” — one primary action, social proof in numbers' },
        ],
      },
      {
        id: 'challenge', label: 'Challenge & solution',
        title: 'From a playful mock-up to a product people trust with their money.',
        blocks: [
          { t: 'p', html: 'The first version of BrainStrada had the right screens but the wrong tone: large gradient blobs, emoji stars next to every heading, three fonts and about eighteen colours. It looked like a game, not like a place to invest in your career — and nothing told learners what to do after a lesson.' },
          { t: 'ch', items: [
            { a: 'It looked childish', ad: 'Purple-orange gradient blobs, glassy cards, mixed fonts (Sora, Poppins, Fredoka) and colours used for decoration made the product feel unserious and hard to read.', b: 'A calm, professional system', bd: 'White and slate surfaces, one indigo accent used only for the main action, Inter for every text role and an 8-point spacing scale. The photos now bring the colour.' },
            { a: 'Learners drift away mid-course', ad: 'After a lesson there was no clear next step, and the quiz and certificate were separate, disconnected screens.', b: 'A guided path to the certificate', bd: 'Finishing a module unlocks its quiz; passing the quiz (70%) leads straight to the certificate. Progress is visible on every learning screen.' },
            { a: 'Checkout felt risky', ad: 'Prices, totals and payment steps were scattered, with no confirmation of what happened after paying.', b: 'A three-step checkout', bd: 'Cart → payment → confirmation with a step indicator, an order summary on every step, a promo code and a receipt at the end.' },
          ]},
          { t: 'gal', items: [
            { src: A('bs-landing.jpg'), title: 'Before (v1)', cap: 'gradient blobs, emoji stars, mixed fonts' },
            { src: A('bs2-hero.jpg'), title: 'After (v2)', cap: 'neutral surfaces, one accent, clear hierarchy' },
          ]},
          { t: 'h3', text: 'What changed in v2' },
          { t: 'cards', cols: 4, items: [
            { ic: '1', title: 'One accent colour', text: '18 colours → slate neutrals + one indigo for actions.' },
            { ic: 'Aa', title: 'One typeface', text: 'Sora, Poppins and Fredoka → Inter, in 12 text styles.' },
            { ic: '▦', title: 'Tokens & components', text: 'Every colour, space and radius is a Figma variable.' },
            { ic: '→', title: 'A clear journey', text: 'Every screen ends with one obvious next step.' },
          ]},
        ],
      },
      {
        id: 'sitemap', label: 'Site map',
        title: 'Public pages sell the course; the app helps you finish it.',
        blocks: [
          { t: 'p', html: 'Visitors see a public landing page and the course catalogue. Once signed in, the navigation changes to search, <strong>My learning</strong> and the cart, because the learner’s job is now different: buy, learn and finish. Checkout and assessment are linear on purpose — one task per screen.' },
          { t: 'sitemap', root: 'BrainStrada', children: [
            { label: 'Landing', children: ['Hero — Explore courses', 'Explore by topic', 'Popular courses', 'Why BrainStrada', 'Instructors', 'Testimonials', 'Footer'] },
            { label: 'Account', children: ['Sign in', 'Sign up', 'Google / GitHub sign-in', 'Forgot password'] },
            { label: 'Catalogue', children: ['Search', 'Categories', 'Course detail', 'Free preview'] },
            { label: 'Checkout', accent: true, children: ['Cart', 'Payment', 'Payment success', 'Receipt'] },
            { label: 'Learning', accent: true, children: ['My learning', 'Play course', 'Course content', 'Module complete'] },
            { label: 'Assessment', accent: true, children: ['Quiz start', 'Quiz', 'Quiz result', 'Certificate'] },
          ]},
        ],
      },
      {
        id: 'userflow', label: 'User flows',
        title: 'The journeys that matter.',
        blocks: [
          { t: 'userflow', title: 'Flow 1 — First visit to first purchase', legend: true, steps: [
            { label: 'Landing', type: 'start' }, { label: 'Explore courses', type: 'action' }, { label: 'Course detail', type: 'screen' },
            { label: 'Signed in?', type: 'decision' }, { label: 'Add to cart', type: 'action' }, { label: 'Cart → Payment', type: 'screen' }, { label: 'Payment success', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 2 — Finish a module and take the quiz', steps: [
            { label: 'My learning', type: 'start' }, { label: 'Play course', type: 'screen' }, { label: 'Last lesson done', type: 'action' },
            { label: 'Module complete', type: 'screen' }, { label: 'Take the quiz', type: 'action' }, { label: 'Quiz start', type: 'screen' }, { label: 'Answer 10 questions', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 3 — From quiz result to certificate', steps: [
            { label: 'Submit quiz', type: 'start' }, { label: 'Quiz result', type: 'screen' }, { label: 'Score ≥ 70%?', type: 'decision' },
            { label: 'Get your certificate', type: 'action' }, { label: 'Certificate', type: 'screen' }, { label: 'Download / share', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 4 — Not passed yet', steps: [
            { label: 'Quiz result', type: 'start' }, { label: 'Review answers', type: 'action' }, { label: 'Rewatch lessons', type: 'screen' },
            { label: 'Retake quiz', type: 'action' }, { label: 'Quiz result', type: 'start' },
          ]},
        ],
      },
      {
        id: 'wireframes', label: 'Wireframes',
        title: 'Structure first: low-fidelity wireframes.',
        blocks: [
          { t: 'p', html: 'Before colour and photos, I laid out every key screen in greyscale to settle the hierarchy and, above all, the position of the <strong>one main action</strong> on each screen — Get started, Add to cart, Checkout, Take the quiz, Get your certificate.' },
          { t: 'gal', cols: 4, items: [
            { src: A('bs2-wf-landing.png'), title: 'Landing' }, { src: A('bs2-wf-signin.png'), title: 'Sign in' },
            { src: A('bs2-wf-course.png'), title: 'Course detail' }, { src: A('bs2-wf-cart.png'), title: 'Cart' },
            { src: A('bs2-wf-payment.png'), title: 'Payment' }, { src: A('bs2-wf-play.png'), title: 'Play course' },
            { src: A('bs2-wf-module-done.png'), title: 'Module complete' }, { src: A('bs2-wf-quiz-start.png'), title: 'Quiz start' },
            { src: A('bs2-wf-quiz.png'), title: 'Quiz' }, { src: A('bs2-wf-result.png'), title: 'Quiz result' },
            { src: A('bs2-wf-certificate.png'), title: 'Certificate' }, { src: A('bs2-wf-success.png'), title: 'Payment success' },
          ]},
          { t: 'h3', text: 'Wireframe user flow' },
          { t: 'p', html: 'Orange boxes mark the element the learner taps; arrows show where it leads.' },
          { t: 'fig', src: A('bs2-flow-wireframe.png'), title: 'Wireframe user flow', cap: 'landing → sign in → course → cart → payment → success → play → module complete → quiz start → quiz → result → certificate' },
        ],
      },
      {
        id: 'system', label: 'Design system',
        title: 'A small design system, built in Figma.',
        blocks: [
          { t: 'p', html: 'Every screen is built from the same foundations, so the product stays consistent as it grows. Colours, spacing and corner radii are <strong>Figma variables</strong> with web code names (for example <code>var(--color-accent-default)</code>), so developers get the same tokens as the design.' },
          { t: 'h3', text: 'Colour' },
          { t: 'swatches', items: [
            { hex: '#2E44C2', fg: '#fff', title: 'Indigo 600', text: 'accent/default — main actions, links, selection' },
            { hex: '#0F172A', fg: '#fff', title: 'Slate 900', text: 'text/primary — headings and body' },
            { hex: '#F8FAFC', fg: '#0F172A', title: 'Slate 50', text: 'bg/canvas — page background' },
            { hex: '#15803D', fg: '#fff', title: 'Green 600', text: 'status/success — completed, passed' },
            { hex: '#F59E0B', fg: '#1a1a1a', title: 'Amber 500', text: 'status/rating — stars only' },
          ]},
          { t: 'h3', text: 'Typography' },
          { t: 'type', big: 'Build the skills your career needs.', mid: 'Inter — Display 56 · H1 40 · H2 32 · H3 24 · H4 18 · Body 18/16/14 · Label 16/14/12', note: 'One typeface for every role. Headings use Semi Bold with slightly tighter tracking; hierarchy comes from size and weight, not colour.' },
          { t: 'h3', text: 'Components' },
          { t: 'cards', cols: 3, items: [
            { ic: 'Btn', title: 'Button', text: 'Primary, Secondary, Ghost × MD/LG × Default, Hover, Disabled — label and optional icon as properties.' },
            { ic: '⌨', title: 'Input', text: 'Default, Focus and Error states with label, value, helper text and icon.' },
            { ic: '▤', title: 'Course card', text: 'Image, category badge, title, instructor, rating and price.' },
            { ic: '☰', title: 'Navbar', text: 'Public (Sign in / Get started) and App (search, My learning, cart, avatar).' },
            { ic: '◫', title: 'Category tile & badge', text: 'Icon tile for topics; neutral, accent and success badges.' },
            { ic: '“', title: 'Testimonial & instructor', text: 'Social proof blocks reused on the landing and sign-in pages.' },
          ]},
          { t: 'chips', items: ['8-pt spacing', 'Radius 6 · 8 · 12 · 16', '3 elevation levels', '35 icons on a 24 px grid', 'Light mode', 'Code names on every token'] },
        ],
      },
      {
        id: 'hifi', label: 'Hi-fi screen flow',
        title: 'The final screens, in the order learners meet them.',
        blocks: [
          { t: 'fig', src: A('bs2-flow-hifi.png'), title: 'Hi-fi user flow', cap: 'tap targets highlighted in orange — from Get started to Get your certificate' },
          { t: 'screenflow', title: 'Discover & buy', items: [
            { src: A('bs2-hero.jpg'), title: 'Landing' }, { src: A('bs2-signin.jpg'), title: 'Sign in' }, { src: A('bs2-signup.jpg'), title: 'Sign up' },
            { src: A('bs2-course.jpg'), title: 'Course detail' }, { src: A('bs2-cart.jpg'), title: 'Cart' }, { src: A('bs2-payment.jpg'), title: 'Payment' },
            { src: A('bs2-payment-success.jpg'), title: 'Payment success' },
          ]},
          { t: 'screenflow', title: 'Learn, test, certify', items: [
            { src: A('bs2-play.jpg'), title: 'Play course' }, { src: A('bs2-module-done.jpg'), title: 'Module complete' }, { src: A('bs2-quiz-start.jpg'), title: 'Quiz start' },
            { src: A('bs2-quiz.jpg'), title: 'Quiz' }, { src: A('bs2-quiz-result.jpg'), title: 'Quiz result' }, { src: A('bs2-certificate.jpg'), title: 'Certificate' },
          ]},
        ],
      },
      {
        id: 'design', label: 'Final design',
        title: 'Quiet surfaces, one clear action per screen.',
        blocks: [
          { t: 'p', html: 'The landing page tells the whole story in one scroll — the promise, topics, popular courses, why BrainStrada, instructors and learners — and ends with a single call to action.' },
          { t: 'longpage', items: [
            { src: A('bs2-landing.jpg'), title: 'Landing page', cap: 'full page — hero, topics, courses, features, instructors, testimonials, CTA, footer' },
          ]},
          { t: 'gal', items: [
            { src: A('bs2-course.jpg'), title: 'Course detail', cap: 'what you’ll learn, curriculum and a sticky purchase card' },
            { src: A('bs2-module-done.jpg'), title: 'Module complete', cap: 'the quiz is unlocked and clearly the next step' },
            { src: A('bs2-quiz.jpg'), title: 'Quiz', cap: 'one question at a time, timer and progress' },
            { src: A('bs2-certificate.jpg'), title: 'Certificate', cap: 'download as PDF or share on LinkedIn' },
          ]},
          { t: 'out', items: [
            { b: '18 → 1', s: 'Accent colours, replaced by one indigo' },
            { b: '13 screens', s: 'Designed and prototyped in Figma' },
            { b: '10+ components', s: 'Built on variables and text styles' },
          ]},
          { t: 'p', html: 'Redesigning BrainStrada taught me that “professional” is mostly <strong>restraint</strong>: fewer colours, one typeface and one obvious next step per screen — and a design system that makes that restraint the default.' },
        ],
      },
    ],
  },

  /* ============================ NOTAFLOW ============================ */
  {
    id: 'notaflow',
    title: 'NotaFlow',
    card: 'Social music platform with live chat & AI',
    summary: 'A music platform where fans join artists’ live sessions, chat with the singer or friends, and get AI suggestions for who to listen to and who is live now.',
    tag: 'UX/UI design',
    cats: ['ux'],
    thumb: { video: A('notaflow.mp4'), poster: A('notaflow.jpg') },
    kicker: 'Case study · UX/UI design · Figma',
    h1: ['NotaFlow — ', 'music without limits', ', live and together'],
    lead: 'A music platform to discover, stream and share music — and to meet the artists. Fans join live sessions, chat with the singer or with friends, and NOTA AI suggests who is live now, the top singers, and the artists they listen to most.',
    meta: [
      ['Role', 'UX/UI Designer'],
      ['Tool', 'Figma (interactive prototype)'],
      ['Platform', 'Web application'],
      ['Key features', 'Live sessions · chat · NOTA AI suggestions'],
    ],
    cover: { video: A('notaflow-demo.mp4'), poster: A('nf-landing.jpg') },
    chapters: [
      {
        id: 'overview', label: 'Overview',
        title: 'Discover, stream, share — and meet the artist.',
        blocks: [
          { t: 'p', html: 'NotaFlow is designed for people who don’t just listen to music: they want to <strong>follow artists, join live sessions and talk with other fans</strong>. The interface had to feel like a night-time concert — dark, focused and full of colour from the artwork.' },
          { t: 'fig', src: A('nf-landing.jpg'), title: 'Landing', cap: '“Music Without Limits” — hero with a single Discover action' },
        ],
      },
      {
        id: 'challenge', label: 'Challenge & solution',
        title: 'Listening is passive. Fandom is social.',
        blocks: [
          { t: 'ch', items: [
            { a: 'Streaming apps are one-way', ad: 'Most platforms play music but leave fans alone. Talking with the artist or friends happens in other apps, and live moments are easy to miss.', b: 'Live sessions with chat, inside the player', bd: 'Fans watch a singer live and chat in the same screen — with the singer or with friends — and can subscribe, join or share in one tap.' },
            { a: 'Discovery feels generic', ad: 'Charts show the same songs to everyone, and it’s hard to know which of your favourite artists is live right now.', b: 'NOTA AI personal suggestions', bd: 'A dedicated AI section suggests live singers to join now, the top singers, and the artists you listen to most.' },
          ]},
          { t: 'h3', text: 'Feature pillars' },
          { t: 'cards', cols: 4, items: [
            { ic: 'IA', title: 'AI mix of the day', text: 'A daily mix generated from your taste.' },
            { ic: 'DJ', title: 'Live AI DJ', text: 'Smooth transitions and live commentary.' },
            { ic: '🔥', title: 'Trending now', text: 'What everyone is listening to.' },
            { ic: '⌕', title: 'Smart search', text: 'Search by mood, artist or lyrics.' },
          ]},
          { t: 'fig', src: A('nf-features.jpg'), title: 'Features', cap: 'Mix du jour IA · DJ IA en direct · Tendances du moment · Recherche intelligente' },
        ],
      },
      {
        id: 'sitemap', label: 'Site map',
        title: 'Two spaces: discover, then belong.',
        blocks: [
          { t: 'p', html: 'The public landing page sells the experience; once signed in, a persistent sidebar gives one-click access to every part of the app. <strong>Live</strong> and <strong>NOTA AI</strong> sit at the same level as the library, because they are the product’s difference.' },
          { t: 'sitemap', root: 'NotaFlow', children: [
            { label: 'Landing', children: ['Hero — Discover Now', 'The Hottest Songs', 'Features', 'Trending Artists', 'Footer'] },
            { label: 'Account', children: ['Log in', 'Social log in', 'Sign up', 'Find your account'] },
            { label: 'Home', children: ['Recommendations', 'Artist pages', 'Search'] },
            { label: 'Library', children: ['Songs — popular', 'Albums', 'Tendance'] },
            { label: 'Live', accent: true, children: ['Live stream', 'Chat with singer', 'Chat with friends', 'Subscribe · Join · Share'] },
            { label: 'NOTA AI', accent: true, children: ['Live singers now', 'Top singers', 'Your most-listened', 'Start a chat'] },
            { label: 'Profile', children: ['Personal details', 'Language & time zone', 'Email addresses'] },
          ]},
        ],
      },
      {
        id: 'userflow', label: 'User flows',
        title: 'The journeys that matter.',
        blocks: [
          { t: 'userflow', title: 'Flow 1 — First visit to first song', legend: true, steps: [
            { label: 'Landing', type: 'start' }, { label: 'Discover Now', type: 'action' }, { label: 'Has an account?', type: 'decision' },
            { label: 'Log in / Sign up', type: 'screen' }, { label: 'Home', type: 'screen' }, { label: 'Play a song', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 2 — Join a live and chat', steps: [
            { label: 'Home', type: 'start' }, { label: 'Live', type: 'screen' }, { label: 'Pick a live artist', type: 'action' },
            { label: 'Live stream', type: 'screen' }, { label: 'Chat with singer or friends?', type: 'decision' }, { label: 'Send message', type: 'action' }, { label: 'Subscribe / Share', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 3 — AI suggestion to live session', steps: [
            { label: 'Sidebar', type: 'start' }, { label: 'NOTA AI', type: 'screen' }, { label: 'Live now · Top · Most-listened', type: 'decision' },
            { label: 'Open suggestion', type: 'action' }, { label: 'Live stream + chat', type: 'screen' }, { label: 'Enjoy together', type: 'start' },
          ]},
          { t: 'userflow', title: 'Flow 4 — Recover an account', steps: [
            { label: 'Log in', type: 'start' }, { label: 'Forgot password', type: 'action' }, { label: 'Find your account', type: 'screen' },
            { label: 'Email or phone', type: 'action' }, { label: 'Back to log in', type: 'start' },
          ]},
        ],
      },
      {
        id: 'wireframes', label: 'Wireframes',
        title: 'Structure first: low-fidelity wireframes.',
        blocks: [
          { t: 'p', html: 'Before colour and imagery, I laid out each key screen in greyscale to settle hierarchy, navigation and the position of the main actions — the persistent sidebar, the live player with its chat panel, and the NOTA AI suggestion cards.' },
          { t: 'gal', cols: 4, items: [
            { src: A('nf-wf-landing.png'), title: 'Landing' }, { src: A('nf-wf-login.png'), title: 'Log in' },
            { src: A('nf-wf-signup.png'), title: 'Sign up' }, { src: A('nf-wf-find.png'), title: 'Find account' },
            { src: A('nf-wf-home.png'), title: 'Home / Artist' }, { src: A('nf-wf-ai.png'), title: 'NOTA AI' },
            { src: A('nf-wf-live.png'), title: 'Live + chat' }, { src: A('nf-wf-profile.png'), title: 'Profile' },
          ]},
          { t: 'h3', text: 'Wireframe user flow' },
          { t: 'p', html: 'Orange boxes mark the element the user taps; arrows show where it leads.' },
          { t: 'fig', src: A('nf-flow-wireframe.png'), title: 'Wireframe user flow', cap: 'landing → log in → sign up / find account → home → NOTA AI → join a live → profile' },
        ],
      },
      {
        id: 'ai', label: 'NOTA AI',
        title: 'An AI section that knows who you want to hear.',
        blocks: [
          { t: 'p', html: '<strong>NOTA AI</strong> turns listening history into social moments. Instead of a static chart, it answers three questions every fan has — and lets you act on the answer straight away.' },
          { t: 'cards', cols: 2, items: [
            { ic: 'live', title: 'Live singers now', text: 'Suggests artists who are streaming live at this moment, so you never miss a session.' },
            { ic: 'chart', title: 'Top singers', text: 'The most popular artists on NotaFlow right now.' },
            { ic: 'head', title: 'Your most-listened', text: 'The singers you play most, ranked from your own listening.' },
            { ic: 'chat', title: 'Chat live — with the singer or friends', text: 'From any suggestion, jump into the live session and talk with the artist or your friends.' },
          ]},
          { t: 'fig', src: A('nf-live.jpg'), title: 'Live & chat', cap: 'video stream with the chat panel, subscribe, join, like and share' },
        ],
      },
      {
        id: 'hifi', label: 'Hi-fi screen flow',
        title: 'The final screens, in the order users meet them.',
        blocks: [
          { t: 'fig', src: A('nf-flow-hifi.png'), title: 'Hi-fi user flow', cap: 'tap targets highlighted in orange — landing → log in → sign up / find account → home → albums → live → profile' },
          { t: 'screenflow', title: 'Onboarding & account', items: [
            { src: A('nf-landing.jpg'), title: 'Landing' }, { src: A('nf-hottest.jpg'), title: 'The Hottest Songs' }, { src: A('nf-features.jpg'), title: 'Features' },
            { src: A('nf-login.jpg'), title: 'Log in' }, { src: A('nf-signup.jpg'), title: 'Sign up' }, { src: A('nf-find.jpg'), title: 'Find your account' },
          ]},
          { t: 'screenflow', title: 'Listening & live', items: [
            { src: A('nf-artist.jpg'), title: 'Artist page' }, { src: A('nf-albums.jpg'), title: 'Albums & songs' }, { src: A('nf-trend.jpg'), title: 'Tendance' },
            { src: A('nf-live.jpg'), title: 'Live + chat' }, { src: A('nf-profile.jpg'), title: 'Profile' },
          ]},
        ],
      },
      {
        id: 'design', label: 'Final design',
        title: 'A dark stage where artwork is the light.',
        blocks: [
          { t: 'p', html: 'Near-black surfaces let album covers and artist photos provide the colour, with magenta glows for emphasis. A thin, futuristic display face is used for section titles (“The Hottest Songs”, “Trending Artists”) against a simple sans-serif for UI text.' },
          { t: 'swatches', items: [
            { hex: '#0D0C11', fg: '#fff', title: 'Night black', text: 'Background and surfaces' },
            { hex: '#D1356A', fg: '#fff', title: 'Magenta glow', text: 'Highlights and calls to action' },
            { hex: '#EDEDED', fg: '#0D0C11', title: 'Soft white', text: 'Text and icons' },
          ]},
          { t: 'gal', items: [
            { src: A('nf-hottest.jpg'), title: 'The Hottest Songs', cap: 'featured tracks with play controls' },
            { src: A('nf-artist.jpg'), title: 'Artist page', cap: 'portrait, bio and albums' },
            { src: A('nf-albums.jpg'), title: 'Albums & popular songs', cap: 'library with sidebar navigation' },
            { src: A('nf-live.jpg'), title: 'Live & direct chat', cap: 'fans talk while they watch' },
          ]},
          { t: 'out', items: [
            { b: 'Live + chat', s: 'With the singer or with friends' },
            { b: 'NOTA AI', s: 'Live now · top singers · most-listened' },
            { b: '12+ screens', s: 'Designed and prototyped in Figma' },
          ]},
          { t: 'h3', text: 'Tested in class' },
          { t: 'p', html: 'NotaFlow was my final UX/UI class project. Classmates who use Spotify every day tested the prototype and gave positive feedback, and the teacher praised the project.' },
        ],
      },
    ],
  },

  /* ============================ GOOGLE LOGO MOTION ============================ */
  {
    id: 'googlemotion',
    title: 'Google Logo Reveal',
    card: 'Motion design study in After Effects',
    summary: 'A 10-second logo animation: light sweeps around a dark “G”, the shape fills with a gradient and resolves into the Google colours. Personal motion study, not affiliated with Google.',
    tag: 'Motion design · After Effects',
    cats: ['design'],
    thumb: { video: A('google-motion.mp4'), poster: A('google-motion.jpg') },
    kicker: 'Case study · Motion design · Logo animation',
    h1: ['Google logo reveal — ', 'motion design', ' in After Effects'],
    lead: 'A short logo reveal I animated in <strong>Adobe After Effects</strong> to practise brand motion: light, rhythm and a clean landing on the final logo. <em>Personal study — not affiliated with or endorsed by Google.</em>',
    meta: [
      ['Role', 'Motion Designer'],
      ['Tool', 'Adobe After Effects'],
      ['Format', '1920 × 1080 · 25 fps · 10 s'],
      ['Type', 'Personal motion study'],
    ],
    cover: { video: A('google-motion-demo.mp4'), poster: A('google-motion.jpg') },
    chapters: [
      {
        id: 'story', label: 'Story',
        title: 'From darkness to colour in 10 seconds.',
        blocks: [
          { t: 'flow', items: [
            { title: 'Light sweep', text: 'Light runs along the edge of a dark “G” silhouette' },
            { title: 'Gradient fill', text: 'The shape fills with a soft multicolour gradient' },
            { title: 'Brand colours', text: 'It settles into the four Google colours' },
            { title: 'Landing', text: 'The logo holds with its label, ready to cut' },
          ]},
          { t: 'gal', items: [
            { src: A('gm-sweep.jpg'), title: 'Light sweep', cap: 'edge light on the dark silhouette' },
            { src: A('gm-gradient.jpg'), title: 'Gradient fill', cap: 'colour enters the shape' },
            { src: A('google-motion.jpg'), title: 'Final frame', cap: 'brand colours and label' },
          ]},
        ],
      },
      {
        id: 'technique', label: 'Technique',
        title: 'Built with light, blur and layer styles.',
        blocks: [
          { t: 'cards', cols: 3, items: [
            { title: 'CC Light Sweep', text: 'Animated light passes create the reveal around the logo.' },
            { title: 'CC Radial Fast Blur', text: 'Light rays and motion energy coming out of the shape.' },
            { title: 'Layer styles & 3D', text: 'Glows, gradient fill and camera moves for depth; time remapping for rhythm.' },
          ]},
          { t: 'chips', items: ['After Effects', 'Keyframes & easing', 'CC Light Sweep', 'CC Radial Fast Blur', 'Layer styles', 'Time remapping', '3D camera'] },
        ],
      },
    ],
  },

  /* ============================ GST-CS (graphic design) ============================ */
  {
    id: 'gst',
    title: 'GST-CS',
    card: 'Logo & brand guidelines for a public health group',
    summary: 'Logo proposal and full charte graphique for the Groupement Sanitaire Territorial Casablanca-Settat — logo, colours, typography, usage rules and mockups.',
    tag: 'Graphic design · Branding',
    cats: ['design'],
    thumb: { img: A('gst-variations.jpg') },
    kicker: 'Case study · Graphic design · Visual identity',
    h1: ['GST-CS — a visual identity for ', 'regional public healthcare'],
    lead: 'My logo proposal and brand guidelines (charte graphique) for the Groupement Sanitaire Territorial Casablanca-Settat, a Moroccan public institution that coordinates healthcare across the region as part of the national health system reform.',
    meta: [
      ['Role', 'Graphic Designer — logo & brand guidelines'],
      ['Client', 'GST Casablanca-Settat (proposal)'],
      ['Deliverables', 'Logo · colours · typography · usage rules · mockups'],
      ['Languages', 'French · Arabic · Tifinagh'],
    ],
    cover: { img: A('gst-cover.jpg') },
    chapters: [
      {
        id: 'context', label: 'Context',
        title: 'One identity for a whole regional health network.',
        blocks: [
          { t: 'p', html: 'The <strong>Groupement Sanitaire Territorial Casablanca-Settat (GST-CS)</strong> is a public institution responsible for coordinating the healthcare offer at regional level, within the reform of Morocco’s national health system.' },
          { t: 'p', html: 'Because it brings many hospitals and health centres under one roof, it needs a visual identity that every establishment can use consistently. The charte graphique sets the rules for the logo, colours, typography and graphic elements, so communication stays <strong>coherent, modern and institutional</strong> on every support.' },
          { t: 'quote', text: '“Ensemble pour une santé de qualité” — Together for quality healthcare.' },
          { t: 'h3', text: 'Brand values' },
          { t: 'kanban', items: ['Proximité', 'Confiance', 'Qualité', 'Innovation', 'Coordination'] },
        ],
      },
      {
        id: 'brief', label: 'Research & brief',
        title: 'What the logo had to say.',
        blocks: [
          { t: 'cards', cols: 2, items: [
            { ic: '1', title: 'Instantly read as healthcare', text: 'Citizens should recognise a health institution at a glance, on a van, a sign or a badge.' },
            { ic: '2', title: 'Express the “groupement”', text: 'Many establishments, one network — the mark should show union and continuity of care.' },
            { ic: '3', title: 'Institutional and trustworthy', text: 'A public body needs a sober, stable look rather than a trendy one.' },
            { ic: '4', title: 'Trilingual by design', text: 'Name set in French, Arabic and Tifinagh, as expected for a Moroccan public institution.' },
          ]},
        ],
      },
      {
        id: 'logo', label: 'Logotype',
        title: 'An ECG in the C, a network in the G.',
        blocks: [
          { t: 'fig', src: A('gst-logo.jpg'), title: 'Logo construction', cap: 'logotype on its construction grid, with the trilingual name' },
          { t: 'cards', cols: 2, items: [
            { ic: 'C', title: 'The ECG trace in the letter “C”', text: 'A direct reference to medicine. A universal symbol of life and of monitoring vital signs, it stands for care, hospital expertise and the Group’s commitment to citizens’ health.' },
            { ic: 'G', title: 'The stroke extending the “G”', text: 'The black curve that extends the G represents the idea of grouping. Its fluid movement symbolises the union and networking of a territory’s health establishments — a path of continuity and cohesion between all actors of the health system.' },
          ]},
          { t: 'fig', src: A('gst-logotype.jpg'), title: 'Logotype page', cap: 'concept explanation from the charte graphique' },
        ],
      },
      {
        id: 'colours', label: 'Colours',
        title: 'Sky blue, black and white.',
        blocks: [
          { t: 'swatches', items: [
            { hex: '#3184C3', fg: '#fff', title: 'Bleu ciel — sky blue', text: 'Trust, health and innovation; a feeling of safety and proximity. CMYK 78/40/2/0 · RGB 49/132/195' },
            { hex: '#000000', fg: '#fff', title: 'Noir — black', text: 'Rigour, professionalism and stability; reinforces the institutional character. CMYK 75/68/67/90' },
            { hex: '#FFFFFF', fg: '#000', title: 'Blanc — white', text: 'Purity, hygiene and transparency — essential values in healthcare. CMYK 0/0/0/0' },
          ]},
          { t: 'fig', src: A('gst-colors.jpg'), title: 'Colour page', cap: 'HEX, CMYK and RGB values with the meaning of each colour' },
        ],
      },
      {
        id: 'type', label: 'Typography',
        title: 'Arial — neutral, legible, everywhere.',
        blocks: [
          { t: 'p', html: '<strong>Arial</strong> is used for the logo and titles. It is neutral, very legible at small and large sizes, and available on every computer in every establishment — so documents produced across the network stay consistent without special fonts.' },
          { t: 'fig', src: A('gst-type.jpg'), title: 'Typography page', cap: 'Arial for the logotype and headings' },
        ],
      },
      {
        id: 'rules', label: 'Variations & usage rules',
        title: 'Protecting the mark.',
        blocks: [
          { t: 'fig', src: A('gst-variations.jpg'), title: 'Logo variations', cap: 'on black, white and sky-blue backgrounds' },
          { t: 'h3', text: 'Incorrect uses' },
          { t: 'cards', cols: 3, items: [
            { title: 'Don’t stretch or compress', text: 'The logo must always keep its proportions.' },
            { title: 'Don’t use other colours', text: 'Only the colours defined in the charte.' },
            { title: 'No shadows, gradients or 3D', text: 'Effects reduce legibility.' },
            { title: 'Keep it straight', text: 'The logo must stay upright and aligned.' },
            { title: 'Don’t remove elements', text: 'The ECG, the G stroke and the names belong together.' },
            { title: 'Mind the background', text: 'Avoid busy backgrounds that hurt visibility.' },
          ]},
          { t: 'fig', src: A('gst-misuse.jpg'), title: 'Incorrect uses', cap: 'visual examples from the charte' },
        ],
      },
      {
        id: 'mockups', label: 'Applications',
        title: 'The identity in the real world.',
        blocks: [
          { t: 'p', html: 'I tested the identity on the supports a regional health group actually uses: staff badges, business cards, signage, administrative documents, vehicles, posters and digital channels.' },
          { t: 'gal', items: [
            { src: A('gst-mock-badge.jpg'), title: 'Badge & business card', cap: 'staff identification' },
            { src: A('gst-mock-doctor.jpg'), title: 'Uniform & signage', cap: 'reception and outdoor sign' },
            { src: A('gst-mock-doc.jpg'), title: 'Documents & building', cap: 'administrative document and façade lettering' },
            { src: A('gst-mock-van.jpg'), title: 'Vehicle & poster', cap: 'mobile health unit and campaign poster' },
          ]},
          { t: 'fig', src: A('gst-mock-digital.jpg'), title: 'Digital', cap: 'website, digital platforms and social media templates' },
          { t: 'out', items: [
            { b: '1 logo', s: 'ECG + network concept' },
            { b: '3 colours', s: 'Sky blue, black, white' },
            { b: '10+ mockups', s: 'Print, signage, vehicles, digital' },
          ]},
        ],
      },
    ],
  },
];

export const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
