/**
 * Projects shown on the portfolio. Every claim here should be something the code or the
 * live product actually does.
 */

export const PROJECT_LIST = [
  {
    id: 'notes',
    problem: 'Students need past questions that still open when campus power or network drops, without the files being passed around freely.',
    name: 'Notes',
    featured: true,
    does: 'A paid study platform for Nigeria Maritime University students. Preview a course for free, pay once with Paystack and read it on your phone. Every page carries the buyer\u2019s name.',
    role: 'Design and development',
    status: 'Live, paid',
    platform: 'Web app',
    year: '2026',
    headline: 'Paid, copy-protected course notes and past questions for NMU students',
    audience: 'Engineering students at Nigeria Maritime University (100 to 500 Level)',
    metaDescription:
      'Notes (study.francisnaga.site) is a paid exam-prep platform for Nigeria Maritime University students with one-time Paystack checkout, server-stamped per-student PDF watermarks, single-device sessions, and offline reading, built by Francis Naga.',
    schema: { type: 'WebApplication', category: 'EducationalApplication', os: 'Web', url: 'https://study.francisnaga.site' },
    summary:
      'Paid exam-prep course packs and worked past questions for Nigeria Maritime University students, with free 3-page previews, one-time Paystack checkout, and copy-protected reading.',
    built: [
      'One-time per-course Paystack checkout with idempotent webhooks, instant receipts, and 3-page free previews before signup',
      'Server-side PDF stamping (pdf-lib) writing each buyer\u2019s name, phone, and email onto every page with scrubbed metadata and canvas-only rendering',
      'Single-device session enforcement, auto-detected course contents, topic search, and offline IndexedDB reading with automatic version updates',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Supabase', 'Paystack', 'PDF.js', 'pdf-lib'],
    links: [
      {
        label: 'Visit Notes',
        url: 'https://study.francisnaga.site',
        primary: true,
      },
    ],
    decisions: [
      {
        area: 'Rendering & Protection',
        title: 'Canvas-only PDF reader paired with per-student server stamping',
        detail:
          'Renders pages strictly to canvas via PDF.js without exposing raw file URLs, while pdf-lib stamps the buyer’s name, phone, and email onto every page and scrubs PDF metadata on delivery.',
      },
      {
        area: 'Mobile Ergonomics',
        title: 'Editorial clarity and one-thumb controls on narrow viewports',
        detail:
          'Pairs readable serif course headings with hairline cards, sticky bottom navigation, and a floating pill pager sized for reliable touch targets on phones.',
      },
      {
        area: 'Offline Resilience',
        title: 'IndexedDB sync with single-device session enforcement',
        detail:
          'Caches purchased packs offline for revision during campus power or network drops, checks for silent content version updates, and invalidates older sessions when signed in elsewhere.',
      },
    ],
    screens: [
      {
        label: 'Course catalogue',
        src: '/projects/notes/notes-landing.webp',
        alt: 'Notes home screen showing course catalogue, pricing in Naira, and free preview access for NMU courses',
      },
      {
        label: 'Protected reader',
        src: '/projects/notes/notes-reader.webp',
        alt: 'Notes protected PDF preview reader for MEE 351 with PREVIEW watermark, Get the full course CTA, and page navigator',
      },
    ],
  },
  {
    id: 'coram',
    name: 'Coram',
    featured: true,
    status: 'In development',
    platform: 'Web app',
    year: '2026',
    does: 'A practice system for law offices: matters, court dates and tasks in one place, with an assistant that turns a typed or spoken note into tasks and diary entries.',
    role: 'Design and development',
    problem: 'Client records, court dates and follow-ups are easy to lose when they live in different places.',
    headline: 'Matters, court dates and tasks for a law office, in one place',
    audience: 'Small law offices and chambers',
    metaDescription:
      'Coram is a practice management web app for law offices: matters, court diary and tasks, built by Francis Naga with Next.js, Express and Supabase. In development.',
    schema: { type: 'WebApplication', category: 'BusinessApplication', os: 'Web' },
    summary: 'Coram keeps a law office\u2019s clients, matters, tasks and court dates in one system. The screens here use sample data.',
    built: [
      'Client register and matter records with parties, assignments and activity history',
      'Court diary and tasks, with unverified dates marked until someone checks them',
      'A capture assistant for typed notes, voice notes and photos',
      'Firm and matter access enforced in the database with row-level security',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Express', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    limits: 'In development and not used with real client records. Document upload and download are switched off. The screenshots show sample data.',
    links: [],
    decisions: [
      {
        area: 'Capture',
        title: 'The risky items wait for a person',
        detail: 'Clear items can be saved straight away, with undo. Court hearings, filing deadlines and anything the assistant is unsure about wait for approval.',
      },
      {
        area: 'Access',
        title: 'Permissions checked in the database',
        detail: 'Row-level security keeps one firm\u2019s records away from another\u2019s, so a mistake in the interface does not open them.',
      },
    ],
    screens: [
      { label: 'Today', src: '/projects/coram/coram-today.webp', alt: 'Coram Today screen with the court diary, unverified dates and tasks, using sample data', width: 1280, height: 820 },
      { label: 'Court diary', src: '/projects/coram/coram-diary.webp', alt: 'Coram court diary, using sample data', width: 1280, height: 820 },
      { label: 'Matters', src: '/projects/coram/coram-matters.webp', alt: 'Coram list of matters, using sample data', width: 1280, height: 820 },
    ],
    phoneScreen: { src: '/projects/coram/coram-phone.webp', alt: 'Coram on a phone, using sample data', width: 390, height: 844 },
  },
  {
    id: 'jetty',
    name: 'Jetty',
    featured: true,
    noPage: true,
    platform: 'Web app',
    year: '2026',
    does: 'A campus marketplace, lodge directory and service booking site for Nigeria Maritime University. Students find rooms, services and items, then message the seller or caretaker on WhatsApp.',
    role: 'Design and development',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    links: [{ label: 'Visit Jetty', url: 'https://jetty.francisnaga.site', primary: true }],
    screens: [{ label: 'Home', src: '/projects/jetty/jetty-home-v2.webp', alt: 'Jetty home screen with search, market, lodge and service shortcuts' }],
  },
  {
    id: 'inkto',
    name: 'Inkto',
    featured: true,
    status: 'On Google Play',
    platform: 'Android app',
    year: '2026',
    does: 'An Android app that scans paper and transcribes voice notes into text you can edit, then export to PDF or DOCX.',
    role: 'Design and development',
    problem: 'Turning paper and voice notes into editable documents takes a lot of retyping.',
    headline: 'Scan and record paperwork into editable text, on Android',
    audience: 'Lawyers and legal professionals in Nigeria',
    metaDescription:
      'Inkto is a native Android app that scans paper documents, transcribes voice notes and exports editable text to PDF and DOCX. Built by Francis Naga in Kotlin and Jetpack Compose.',
    schema: { type: 'MobileApplication', category: 'BusinessApplication', os: 'Android', url: 'https://play.google.com/store/apps/details?id=com.inkto.app' },
    summary: 'A native Android app that scans documents, records voice notes and gives you text you can edit.',
    built: [
      'Document scanning with automatic edge detection, using the ML Kit document scanner',
      'Voice recording and audio upload, transcribed in the cloud',
      'Matter folders stored on the phone',
      'Export to PDF and DOCX',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'ML Kit', 'Supabase', 'Cloudflare Workers'],
    links: [{ label: 'Get it on Google Play', url: 'https://play.google.com/store/apps/details?id=com.inkto.app', primary: true }],
    decisions: [
      {
        area: 'Pipeline',
        title: 'Scan on the phone, read in the cloud',
        detail: 'ML Kit finds and straightens the page on the device. Turning it into text needs a connection.',
      },
      {
        area: 'Review',
        title: 'Keep the original next to the text',
        detail: 'The transcript and the original sit on two tabs, and the app says to cross-check before legal or official use.',
      },
    ],
    screens: [
      { label: 'Home', src: '/projects/inkto/inkto-home.webp', alt: 'Inkto home screen with audio, handwriting and scan actions' },
      { label: 'Audio', src: '/projects/inkto/04-audio-waveform.png', alt: 'Inkto audio player for a recording, with speed controls' },
    ],
  },
  {
    id: 'docproof',
    problem: 'An AI reading a legal document can state a figure the document never said.',
    name: 'docproof',
    line: 'Facts from legal documents, each with the line that supports it. A prototype.',
    limits:
      'A prototype. A figure cut off part-way can still pass the check, and so can a misleading figure that really is in the text. It was tested on 12 invented documents, one trial each.',
    status: 'Prototype, live',
    platform: 'AI agent and MCP server',
    year: '2026',
    headline: 'Facts from legal documents, each with the line that supports it',
    audience: 'Developers and legal-tech teams working with Nigerian legal documents',
    metaDescription:
      'docproof is a prototype AI agent that extracts facts from legal documents with a source quote for each, with an evaluation suite and an MCP server. Built by Francis Naga with AI assistance.',
    schema: { type: 'WebApplication', category: 'DeveloperApplication', os: 'Web', url: 'https://docproof.francisnaga.site' },
    summary:
      'An agent that reads a legal document and shows its working. Plain code rejects any fact its quote does not support.',
    built: [
      'Agent loop that picks its own next step, with a deterministic check on every fact it proposes',
      'Evaluation suite on 12 invented documents: 11 fully correct for the agent, 10 for a single model call, one trial each',
      'Public MCP server using pattern rules only, listed in the official MCP Registry',
    ],
    stack: ['Python', 'FastMCP', 'FastAPI', 'Gemini', 'GitHub Actions', 'Vercel'],
    links: [
      { label: 'View docproof', url: 'https://docproof.francisnaga.site', primary: true },
    ],
    decisions: [
      {
        area: 'Trust',
        title: 'The model suggests, code decides',
        detail:
          'A fact is kept only if its quote is in the document and supports the value. This stops invented figures, though not a misleading figure that really is in the text.',
      },
      {
        area: 'Measurement',
        title: 'The agent is tested against simpler methods',
        detail:
          'Pattern rules, one model call and the agent run on the same documents. The agent leads by one document, which is too small a gap to call a win.',
      },
    ],
    screens: [
      { label: 'Overview', src: '/projects/docproof/docproof-home.webp', alt: 'docproof project page explaining how the agent checks each fact' },
      { label: 'Sample document', src: '/projects/docproof/docproof-sample.webp', alt: 'docproof sample legal document with extracted facts' },
    ],
  },
  {
    id: 'cemguard',
    problem: 'Rows of sensor readings don\u2019t tell a plant team what is failing or what it will cost.',
    name: 'CemGuard',
    line: 'Predictive maintenance for process plants, running on simulated data. A prototype.',
    limits: 'A prototype running on simulated data. The ₦54M downtime cost per hour is an assumption, not plant data.',
    status: 'Prototype, simulated data',
    platform: 'Web app',
    year: '2026',
    headline: 'Predictive maintenance decision-support for continuous-process plants',
    audience: 'Reliability and maintenance engineers in heavy industry and marine engineering',
    metaDescription:
      'CemGuard is a predictive maintenance and reliability platform with physics-based digital twins and Weibull failure modelling, built by Francis Naga with Next.js and TypeScript.',
    schema: { type: 'SoftwareSourceCode', language: 'TypeScript' },
    summary:
      'Predictive maintenance and reliability decision-support platform for heavy continuous-process plants and marine engineering.',
    built: [
      'Physics-engine driven 3D SVG digital twins mathematically bound to simulated sensor telemetry',
      'Weibull failure distribution modeling linking mechanical stress to failure probability',
      'Dynamic financial risk translation quantifying plant downtime exposure at an assumed ₦54M per hour',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Zustand', 'Supabase'],
    links: [],
    decisions: [
      {
        area: 'Visual Telemetry',
        title: 'Sensor values bound directly into interactive equipment twins',
        detail:
          'Links mechanical stress readings and Weibull failure curves to 3D SVG plant visuals instead of forcing reliability teams to scan isolated rows of numbers.',
      },
      {
        area: 'Risk Translation',
        title: 'Technical failure probability paired with downtime exposure',
        detail:
          'Models unplanned stoppage impact at an assumed ₦54M per hour alongside machine health metrics so engineers and plant leadership act from one shared view.',
      },
    ],
    screens: [
      {
        label: 'Fleet health overview',
        src: '/projects/cemguard/cemguard-dashboard.webp',
        alt: 'CemGuard fleet health, OEE monitoring, and active risk telemetry',
      },
      {
        label: 'Physics simulator',
        src: '/projects/cemguard/cemguard-simulator.webp',
        alt: 'CemGuard physics simulation engine, live mass flow, and throughput dynamics',
      },
    ],
  },
];

/** Shown large on the home page. */
export const FEATURED_PROJECTS = PROJECT_LIST.filter((p) => p.featured);
/** Projects with their own page at /work/<id>. */
export const CASE_PROJECTS = PROJECT_LIST.filter((p) => !p.noPage);

/** Listed by name further down the home page. */
export const OTHER_PROJECTS = [
  { id: 'docproof', name: 'docproof', line: 'Facts from legal documents, each with the line that supports it. A prototype.', page: true },
  { id: 'cemguard', name: 'CemGuard', line: 'Predictive maintenance for process plants, on simulated data. A prototype.', page: true },
  { id: 'rota', name: 'Rota', line: 'QR attendance for universities, built to keep working on a weak network.' },
  { id: 'invoiceflow', name: 'InvoiceFlow', line: 'Invoicing for Nigerian freelancers and small businesses, with Paystack checkout.' },
  { id: 'recall', name: 'Recall', line: 'Exam revision for engineering students, with study decks that work offline.' },
  { id: 'coursemate', name: 'Coursemate', line: 'Lecture notes and timetable companion for NMU engineering students.' },
];
