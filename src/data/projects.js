/**
 * Projects shown on the portfolio. Every claim here should be something the code or the
 * live product actually does.
 */

export const PROJECT_LIST = [
  {
    id: 'notes',
    problem: 'Students need past questions they can still open when the power or network drops. The notes also should not get passed round a whole class for free.',
    name: 'Notes',
    featured: true,
    does: 'A paid study platform for Nigeria Maritime University students. Preview a course for free, pay once with Paystack and read it on your phone. Every page carries the buyer\u2019s name.',
    role: 'Design and development',
    status: 'Live, paid',
    platform: 'Web app',
    year: '2026',
    headline: 'Course notes and past questions NMU students can buy and read on their phones',
    audience: 'Engineering students at Nigeria Maritime University (100 to 500 Level)',
    metaDescription: 'Notes is a study platform for Nigeria Maritime University students: preview a course free, pay once with Paystack and read it on your phone. Built by Francis Naga.',
    schema: { type: 'WebApplication', category: 'EducationalApplication', os: 'Web', url: 'https://study.francisnaga.site' },
    summary: 'A student previews a course free, pays once through Paystack and reads it on their phone.',
    built: [
      'A free preview of each course, with no account needed',
      'Payment through Paystack, with a receipt once it goes through',
      'A reader with a contents list and topic search',
      'Saving a bought course to the phone, to read without network',
    ],
    limits: 'It is live at study.francisnaga.site.',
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
        title: 'Every page names its buyer',
        detail: 'The buyer’s name, phone number and email are printed on each page before it reaches them. A screenshot is still possible, but a shared page shows who it came from.',
      },
      {
        title: 'No download button',
        detail: 'Pages are drawn inside the browser, so the PDF file itself is not handed over.',
      },
      {
        title: 'One device at a time',
        detail: 'Signing in on a new phone signs the old one out, which makes sharing one login harder.',
      },
    ],
    screens: [
      {
        label: 'Course catalogue',
        src: '/projects/notes/notes-landing.webp',
        alt: 'Notes home screen showing course catalogue, pricing in Naira, and free preview access for NMU courses',
      },
      {
        label: 'Reader',
        src: '/projects/notes/notes-reader.webp',
        alt: 'Notes preview of MEE 351, marked PREVIEW, with a button to get the full course',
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
      'A record of each client and case, with who is assigned and what has happened',
      'A court diary and task list, where a date stays marked unverified until someone checks it',
      'An assistant that turns a typed note, voice note or photo into tasks and dates',
      'Each firm can see only its own records',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Express', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    limits: 'In development and not used with real client records. Document upload and download are switched off. The screenshots show sample data.',
    links: [],
    decisions: [
      {
        title: 'The risky items wait for a person',
        detail: 'Clear items can be saved straight away, with undo. Court hearings, filing deadlines and anything the assistant is unsure about wait for approval.',
      },
      {
        title: 'The database guards each firm’s records',
        detail: 'The rule is enforced where the data is stored, so a mistake on a screen does not open another firm’s files.',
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
      'Scanning a page with the camera, straightened automatically',
      'Recording or uploading audio and getting a transcript',
      'A folder for each case, kept on the phone',
      'Export to PDF or Word',
    ],
    limits: 'It is on Google Play. Turning a scan or recording into text needs an internet connection.',
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'ML Kit', 'Supabase', 'Cloudflare Workers'],
    links: [{ label: 'Get it on Google Play', url: 'https://play.google.com/store/apps/details?id=com.inkto.app', primary: true }],
    decisions: [
      {
        title: 'Only the text step needs internet',
        detail: 'The phone finds and straightens the page by itself. Turning it into text happens online.',
      },
      {
        title: 'The original stays beside the text',
        detail: 'You can compare the two, and the app says to check before any legal or official use.',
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
    metaDescription: 'docproof is a prototype that pulls facts from legal documents and shows the line each came from. Built by Francis Naga with AI assistance.',
    schema: { type: 'WebApplication', category: 'DeveloperApplication', os: 'Web', url: 'https://docproof.francisnaga.site' },
    summary: 'It pulls facts out of a legal document and shows the line each one came from. If that line does not back the fact up, the fact is thrown out.',
    built: [
      'An assistant that searches the document step by step and checks every fact it finds',
      'A test on 12 invented documents, one try each: the assistant got 11 fully right and a single AI request got 10',
      'A public MCP server, so other AI tools can use it. It runs on fixed rules, with no AI',
    ],
    stack: ['Python', 'FastMCP', 'FastAPI', 'Gemini', 'GitHub Actions', 'Vercel'],
    links: [
      { label: 'View docproof', url: 'https://docproof.francisnaga.site', primary: true },
    ],
    decisions: [
      {
        title: 'The AI suggests, ordinary code decides',
        detail: 'A fact is kept only if its quoted line is in the document and supports it. This stops made-up figures, but not a misleading figure that really is in the text.',
      },
      {
        title: 'Tested against simpler ways',
        detail: 'Fixed rules, one AI request and the full assistant read the same documents. The assistant did better by one document, too small a gap to call a win.',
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
    headline: 'Showing a plant team what may fail and what a stoppage would cost',
    audience: 'Reliability and maintenance engineers in heavy industry and marine engineering',
    metaDescription: 'CemGuard is a prototype that shows what in a process plant may fail and what a stoppage would cost, using simulated data. Built by Francis Naga.',
    schema: { type: 'SoftwareSourceCode', language: 'TypeScript' },
    summary: 'A dashboard that turns machine readings into a view of what needs attention. It runs on simulated data.',
    built: [
      'Diagrams of the equipment that change with the readings',
      'An estimate of how likely a part is to fail',
      'The money at risk if the plant stops, using an assumed ₦54M an hour',
      'A simulator for trying changes to the plant',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Zustand', 'Supabase'],
    links: [],
    decisions: [
      {
        title: 'Readings shown on the machine',
        detail: 'A team sees the problem on a diagram of the equipment instead of hunting through rows of numbers.',
      },
      {
        title: 'Risk shown beside cost',
        detail: 'The chance of failure sits next to what a stoppage would cost, so engineers and managers read one screen.',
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
];
