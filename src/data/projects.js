/**
 * Projects shown on the portfolio.
 *
 * 5 Flagship Projects (Featured Tier with full live device mockups)
 * + Secondary Archive (Expandable "See More Work" grid).
 */

export const FEATURED_PROJECTS = [
  {
    id: 'notes',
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
    id: 'jetty',
    name: 'Jetty',
    status: 'Live in Production',
    platform: 'Web · Mobile First',
    year: '2026',
    headline: 'Campus marketplace and housing directory for NMU students',
    audience: 'Students at Nigeria Maritime University (Okerenkoko and Kurutie campuses)',
    metaDescription:
      'Jetty is a campus marketplace, student lodge directory and services platform for Nigeria Maritime University students, built by Francis Naga with Next.js and Supabase.',
    schema: { type: 'WebApplication', category: 'LifestyleApplication', os: 'Web', url: 'https://jetty.francisnaga.site' },
    summary:
      'Campus marketplace, housing directory, and services platform built for Nigeria Maritime University students.',
    built: [
      'Off-campus student lodge directory with direct caretaker WhatsApp verification',
      'Student marketplace for cadet action rigs, boots, and hostel supplies',
      'Campus service booking for uniform alterations, laundry, and grooming',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    links: [
      {
        label: 'Visit Jetty',
        url: 'https://jetty.francisnaga.site',
        primary: true,
      },
      {
        label: 'GitHub',
        url: 'https://github.com/francisnaga/Island-Hub',
      },
    ],
    decisions: [
      {
        area: 'Checkout Friction',
        title: 'Zero-signup WhatsApp handoff to verified caretakers',
        detail:
          'Routes inquiries straight to verified lodge caretakers and student vendors via WhatsApp so urgent housing or laundry requests do not stall inside an extra chat inbox.',
      },
      {
        area: 'Scannable Hierarchy',
        title: 'Availability, price, and campus proximity first',
        detail:
          'Designs compact mobile listing cards around verification badges, pricing, and quick search filters tuned for spotty campus connectivity.',
      },
    ],
    screens: [
      {
        label: 'Campus marketplace',
        src: '/projects/jetty/jetty-nmu-marketplace.webp',
        alt: 'Jetty live mobile marketplace screen with student listings and search',
      },
      {
        label: 'Verified vendor',
        src: '/projects/jetty/jetty-nmu-vendor.webp',
        alt: 'Jetty verified vendor storefront with direct WhatsApp messaging button',
      },
    ],
  },
  {
    id: 'inkto',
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
      {
        label: 'GitHub',
        url: 'https://github.com/francisnaga/Inkto-app',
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
    name: 'CemGuard',
    status: 'Industrial IoT Prototype',
    platform: 'Web · Physics Simulation',
    year: '2026',
    headline: 'Predictive maintenance decision-support for continuous-process plants',
    audience: 'Reliability and maintenance engineers in heavy industry and marine engineering',
    metaDescription:
      'CemGuard is a predictive maintenance and reliability platform with physics-based digital twins and Weibull failure modelling, built by Francis Naga with Next.js and TypeScript.',
    schema: { type: 'SoftwareSourceCode', repo: 'https://github.com/francisnaga/CemGuard', language: 'TypeScript' },
    summary:
      'Predictive maintenance and reliability decision-support platform for heavy continuous-process plants and marine engineering.',
    built: [
      'Physics-engine driven 3D SVG digital twins mathematically bound to live sensor telemetry',
      'Weibull failure distribution modeling linking mechanical stress to failure probability',
      'Dynamic financial risk translation quantifying plant downtime exposure at ₦54M/hour',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Zustand', 'Supabase'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/francisnaga/CemGuard',
        primary: true,
      },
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
          'Quantifies unplanned stoppage impact at ₦54M/hour alongside machine health metrics so engineers and plant leadership act from one shared view.',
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
  {
    id: 'docproof',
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
];

export const OTHER_PROJECTS = [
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
      {
        label: 'GitHub',
        url: 'https://github.com/francisnaga/adesse',
      },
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
      {
        label: 'GitHub',
        url: 'https://github.com/francisnaga/INVOICEFLOW',
      },
    ],
  },
  {
    id: 'civictrack',
    name: 'CivicTrack',
    category: 'Civic Tech & Public Works',
    year: '2026',
    summary:
      'Smart municipal complaint and issue reporting platform connecting citizens directly with response teams.',
    highlights:
      'Geotagged infrastructure issue submission, automated severity ranking, and public resolution timelines.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/francisnaga',
      },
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
      {
        label: 'GitHub',
        url: 'https://github.com/BuildItt-Inc/definam-pwa',
      },
    ],
  },
  {
    id: 'metamask-sim',
    name: 'Metamask Simulator',
    category: 'Web3 & Simulation',
    year: '2026',
    summary:
      'Mobile-first crypto wallet simulator with multi-chain asset and treasury management.',
    highlights:
      'Multi-chain wallet address generator, ERC-20 internal transfer sandbox, and realistic gas fee estimation.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/francisnaga/Metamask-Simulator',
      },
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
      {
        label: 'GitHub',
        url: 'https://github.com/francisnaga/Coursemate',
      },
    ],
  },
];

export const CAPABILITIES = [
  {
    num: '01',
    title: 'Web & Mobile Development',
    desc: 'Building responsive web platforms and Android applications, from interface implementation through backend integration, data modelling and deployment.',
    tags: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Supabase', 'Kotlin'],
  },
  {
    num: '02',
    title: 'Product Design & UX',
    desc: 'Turning an unclear brief into a usable product: mapping the core flow, shaping the interface, reducing friction and making sensible trade-offs for the people using it.',
    tags: ['Product Thinking', 'UI Design', 'Responsive Design', 'Figma', 'Prototyping'],
  },
  {
    num: '03',
    title: 'Backend & Integrations',
    desc: 'Connecting interfaces to reliable services, databases and third-party tools, including payment flows, authentication, file handling and operational workflows.',
    tags: ['PostgreSQL', 'Prisma', 'REST APIs', 'Paystack', 'Webhooks', 'Python'],
  },
  {
    num: '04',
    title: 'Automation & Technical Delivery',
    desc: 'Reducing repetitive work and getting products ready to ship through practical automation, deployment, technical SEO basics and maintainable implementation.',
    tags: ['Python', 'Git & GitHub', 'Vercel', 'Technical SEO', 'Workflow Automation'],
  },
];

export const PROJECTS = FEATURED_PROJECTS;
