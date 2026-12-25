/**
 * Projects shown on the portfolio.
 *
 * 4 Flagship Projects (Featured Tier with full live device mockups)
 * + Secondary Archive (Expandable "See More Work" grid).
 */

export const FEATURED_PROJECTS = [
  {
    id: 'notes',
    problem: 'Students need past questions that still open when campus power or network drops, without the files being passed around freely.',
    decision: {
      title: 'Stamp every page with the buyer',
      detail: 'Pages render to canvas only, and each copy carries the buyer\u2019s name, phone and email.',
    },
    name: 'Notes',
    status: 'Live · Paid Platform',
    platform: 'Web · Protected PWA',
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
    id: 'docproof',
    problem: 'An AI reading a legal document can state a figure the document never said.',
    decision: {
      title: 'The model suggests, code decides',
      detail: 'A fact is kept only if its quote is in the document and supports the value.',
    },
    name: 'docproof',
    status: 'Prototype · Live',
    platform: 'AI Agent · MCP Server',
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
      { label: 'GitHub', url: 'https://github.com/francisnaga/docproof' },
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
    id: 'inkto',
    problem: 'Lawyers need to turn paper and voice notes into text they can trust, including where there is no reception.',
    decision: {
      title: 'Show where the machine is unsure',
      detail: 'Low-confidence speech is flagged in place, so names and citations get checked before export.',
    },
    name: 'Inkto',
    wordmark: 'inkto',
    status: 'Live on Google Play',
    platform: 'Android · Native Kotlin',
    year: '2026',
    headline: 'Document scanning and voice transcription for legal work, on Android',
    audience: 'Lawyers and legal professionals in Nigeria',
    metaDescription:
      'Inkto is a native Android app that scans paper documents, transcribes voice notes and exports editable text to PDF and DOCX. Built by Francis Naga in Kotlin and Jetpack Compose.',
    schema: { type: 'MobileApplication', category: 'BusinessApplication', os: 'Android', url: 'https://play.google.com/store/apps/details?id=com.inkto.app' },
    summary:
      'Mobile utility that scans physical documents, records voice dictation, and generates structured editable text.',
    built: [
      'On-device document scanning with perspective edge correction and OCR',
      'Voice note recording with speech transcription and uncertainty review',
      'Matter filing system with one-tap export to PDF and DOCX',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'ML Kit', 'Supabase'],
    links: [
      {
        label: 'Get on Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.inkto.app',
        primary: true,
      },
    ],
    decisions: [
      {
        area: 'Offline Native Pipeline',
        title: 'On-device scanning, OCR, and Room storage in Jetpack Compose',
        detail:
          'Runs document edge correction and OCR locally via ML Kit so lawyers can capture and search filings inside courtrooms with zero reception.',
      },
      {
        area: 'Human Review UI',
        title: 'Inline uncertainty review before PDF and DOCX export',
        detail:
          'Surfaces low-confidence speech transcription spans in context so legal professionals verify names and citations before exporting structured documents.',
      },
    ],
    screens: [
      {
        label: 'Welcome flow',
        src: '/projects/inkto/inkto-welcome.webp',
        alt: 'Inkto welcome screen: The transcription engine for legal minds',
      },
      {
        label: 'Transcription workspace',
        src: '/projects/inkto/inkto-workspace.webp',
        alt: 'Inkto workspace sign-in and note transcription view',
      },
    ],
  },
  {
    id: 'cemguard',
    problem: 'Rows of sensor readings don\u2019t tell a plant team what is failing or what it will cost.',
    decision: {
      title: 'Put the readings on the machine itself',
      detail: 'Simulated stress readings and Weibull failure curves drive a visual of the equipment.',
    },
    name: 'CemGuard',
    status: 'Prototype · Simulated data',
    platform: 'Web · Physics Simulation',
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
      'Dynamic financial risk translation quantifying plant downtime exposure at a modelled ₦54M/hour',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Zustand', 'Supabase'],
    links: [
    ],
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
          'Models unplanned stoppage impact at ₦54M/hour alongside machine health metrics so engineers and plant leadership act from one shared view.',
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

export const OTHER_PROJECTS = [
  {
    id: 'jetty',
    name: 'Jetty',
    category: 'Campus Marketplace',
    year: '2026',
    summary:
      'Campus marketplace, housing directory, and services platform built for Nigeria Maritime University students.',
    highlights:
      'Student lodge directory, marketplace and service booking, with a direct WhatsApp handoff to caretakers and vendors.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    links: [
      {
        label: 'Visit Jetty',
        url: 'https://jetty.francisnaga.site',
      },
    ],
  },
  {
    id: 'rota',
    name: 'Rota',
    category: 'Campus Utility',
    year: '2026',
    summary:
      'Offline-first QR attendance app for universities, with rotating 15-second QR and 6-digit fallback codes built for weak campus networks.',
    highlights:
      'Queue-backed offline check-ins that sync when back online, Google Sign-In, and per-course semester records.',
    stack: ['JavaScript', 'Supabase', 'PostgreSQL (RLS)', 'Service Worker', 'Vercel'],
    links: [
    ],
  },
  {
    id: 'invoiceflow',
    name: 'InvoiceFlow (NCB)',
    category: 'Fintech & Invoicing',
    year: '2026',
    summary:
      'Automated invoicing and client management suite built for Nigerian freelancers and small businesses.',
    highlights:
      'Integrated Paystack checkout, automated VAT/WHT tax compliance, and instant WhatsApp invoice delivery.',
    stack: ['Next.js', 'TypeScript', 'Paystack API', 'Tailwind CSS'],
    links: [
    ],
  },
  {
    id: 'recall',
    name: 'Recall',
    category: 'EdTech & Learning',
    year: '2026',
    summary:
      'Offline-first learning and engineering exam revision platform built for students.',
    highlights:
      'FastAPI backend with Next.js PWA, active recall revision decks, and client-side caching for low-connectivity environments.',
    stack: ['Next.js PWA', 'FastAPI', 'Python', 'PostgreSQL'],
    links: [
    ],
  },
  {
    id: 'coursemate',
    name: 'Coursemate',
    category: 'Academic Companion',
    year: '2026',
    summary:
      'Lecture notes, timetable organizer, and academic companion built for engineering students at NMU.',
    highlights:
      'Offline semester syllabus organizer, GPA calculator, and course material distribution repository.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [
    ],
  },
];

export const PROJECTS = FEATURED_PROJECTS;
