import { useId, useState } from 'react';

/* Small illustrations of the one decision behind each project. Not the real apps. */

function NotesDemo() {
  const [name, setName] = useState('');
  const id = useId();
  const stamp = name.trim() || 'Your name';
  return (
    <>
      <label htmlFor={id} className="demo-label">Buy a copy as</label>
      <input
        id={id}
        className="demo-input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type a name"
        maxLength={28}
        autoComplete="off"
      />
      <div className="demo-page" role="img" aria-label={`A page of notes stamped with ${stamp}`}>
        {[88, 72, 94, 60, 83, 90, 48].map((w) => (
          <span key={w} className="demo-line" style={{ width: `${w}%` }} />
        ))}
        <div className="demo-stamps" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i}>{stamp} &nbsp; {stamp}</span>
          ))}
        </div>
      </div>
      <p className="demo-note">Now imagine screenshotting that and sending it to the class group. What you type stays in this browser.</p>
    </>
  );
}

const SOURCE = 'The claimant lent the defendant \u20a62,500,000 on 4 March 2025.';
const SUGGESTIONS = [
  { id: 'ok', label: 'Amount: \u20a62,500,000', quote: '\u20a62,500,000', value: '2500000', kind: 'number' },
  { id: 'wrong', label: 'Amount: \u20a625,000,000', quote: '\u20a62,500,000', value: '25000000', kind: 'number' },
  { id: 'made-up', label: 'Interest: 10% a month', quote: 'interest at 10% monthly', value: '10', kind: 'number' },
];

/** The same two questions the decision describes: is the quote there, and does it support the value? */
function verify({ quote, value }) {
  if (!SOURCE.includes(quote)) return { kept: false, why: 'Rejected. That quote isn\u2019t anywhere in the document.' };
  if (quote.replace(/\D/g, '') !== value) return { kept: false, why: 'Rejected. The quote is real, but it says a different figure.' };
  return { kept: true, why: 'Kept. The quote is in the document and matches the value.' };
}

function DocproofDemo() {
  const [picked, setPicked] = useState(null);
  const result = picked ? verify(picked) : null;
  const at = result && SOURCE.includes(picked.quote) ? SOURCE.indexOf(picked.quote) : -1;
  return (
    <>
      <p className="demo-doc">
        {at < 0 ? (
          SOURCE
        ) : (
          <>
            {SOURCE.slice(0, at)}
            <mark className={result.kept ? 'is-kept' : 'is-rejected'}>{picked.quote}</mark>
            {SOURCE.slice(at + picked.quote.length)}
          </>
        )}
      </p>
      <p className="demo-label">The model suggests. Pick one:</p>
      <div className="demo-chips">
        {SUGGESTIONS.map((s) => (
          <button key={s.id} type="button" className="demo-chip" aria-pressed={picked?.id === s.id} onClick={() => setPicked(s)}>
            {s.label}
          </button>
        ))}
      </div>
      <p className={`demo-verdict${result ? (result.kept ? ' is-kept' : ' is-rejected') : ''}`} aria-live="polite">
        {result ? result.why : 'Then code decides.'}
      </p>
      <p className="demo-note">An invented sentence. The check runs here in your browser.</p>
    </>
  );
}

const DOUBTS = {
  amount: ['fifty', 'fifteen'],
  period: ['quarterly', 'yearly'],
};

function InktoDemo() {
  const [fixed, setFixed] = useState({});
  const left = Object.keys(DOUBTS).length - Object.keys(fixed).length;
  const word = (key) =>
    fixed[key] ? (
      <span className="demo-checked">{fixed[key]}</span>
    ) : (
      <span className="demo-doubt" role="group" aria-label={`Unsure: ${DOUBTS[key].join(' or ')}`}>
        {DOUBTS[key].map((option) => (
          <button key={option} type="button" onClick={() => setFixed((f) => ({ ...f, [key]: option }))}>
            {option}
          </button>
        ))}
      </span>
    );
  return (
    <>
      <p className="demo-label">A voice note, typed out. Tap what you actually said.</p>
      <p className="demo-doc demo-transcript">
        The rent is {word('amount')} thousand naira, paid {word('period')}.
      </p>
      <p className={`demo-verdict${left ? '' : ' is-kept'}`} aria-live="polite">
        {left ? `${left} ${left === 1 ? 'word' : 'words'} to check before export.` : 'Checked. Ready to export.'}
      </p>
      {left === 0 && (
        <button type="button" className="demo-chip" onClick={() => setFixed({})}>Start again</button>
      )}
    </>
  );
}

const ETA = 8000;
const BETA = 2.5;
const MAX_HOURS = 12000;
const failedBy = (hours) => 1 - Math.exp(-((hours / ETA) ** BETA));
const toPoint = (hours) => `${((hours / MAX_HOURS) * 300).toFixed(1)},${(100 - failedBy(hours) * 92).toFixed(1)}`;
const CURVE = Array.from({ length: 61 }, (_, i) => toPoint((i / 60) * MAX_HOURS)).join(' ');

function CemGuardDemo() {
  const [hours, setHours] = useState(3000);
  const id = useId();
  const percent = Math.round(failedBy(hours) * 100);
  const [x, y] = toPoint(hours).split(',');
  const level = percent < 20 ? 'is-kept' : percent < 60 ? 'is-watch' : 'is-rejected';
  return (
    <>
      <label htmlFor={id} className="demo-label">
        Bearing running hours: <strong>{hours.toLocaleString('en-NG')}</strong>
      </label>
      <input
        id={id}
        type="range"
        className="demo-range"
        min="0"
        max={MAX_HOURS}
        step="250"
        value={hours}
        onChange={(e) => setHours(Number(e.target.value))}
      />
      <svg viewBox="-4 0 312 108" className="demo-curve" aria-hidden="true">
        <path d="M0 4 L0 100 L304 100" className="axis" />
        <polyline points={CURVE} className="curve" />
        <path d={`M${x} 100 L${x} ${y}`} className="drop" />
        <circle cx={x} cy={y} r="5" className={`dot ${level}`} />
      </svg>
      <p className={`demo-verdict ${level}`} aria-live="polite">
        About {percent}% of bearings like this would have failed by now.
      </p>
      <p className="demo-note">A Weibull curve with made-up parameters. Not plant data.</p>
    </>
  );
}

const DEMOS = {
  notes: { label: 'Stamp a page yourself', Demo: NotesDemo },
  docproof: { label: 'Try to fool it', Demo: DocproofDemo },
  inkto: { label: 'Check a transcript', Demo: InktoDemo },
  cemguard: { label: 'Wear out a bearing', Demo: CemGuardDemo },
};

export default function TryIt({ projectId }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const entry = DEMOS[projectId];
  if (!entry) return null;
  const { label, Demo } = entry;
  return (
    <div className={`tryit${open ? ' is-open' : ''}`}>
      <button type="button" className="tryit-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}>
        <span className="tryit-mark" aria-hidden="true" />
        {open ? 'Close' : label}
      </button>
      <div id={panelId} className="tryit-panel" hidden={!open}>
        <Demo />
      </div>
    </div>
  );
}
