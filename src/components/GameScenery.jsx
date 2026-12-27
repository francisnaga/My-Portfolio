import StoryDrawing from './StoryDrawings';
import { ITEMS, KEYS, NAMES, SPACING, gateX, PLACES } from '../lib/game';
import { titleCase } from '../lib/titleCase';

function Icon({ item }) {
  if (item.letter) return <text className="g-letter" textAnchor="middle" y="9">{item.letter}</text>;
  if (item.id === 'crayon') return <path className="g-line" d="M-12 8 L6 -12 L13 -5 L-5 14 L-14 15 Z M1 -7 L8 0" />;
  if (item.id === 'tag') return <><rect className="g-line" x="-18" y="-10" width="36" height="20" rx="2" /><text className="g-small" textAnchor="middle" y="4">NAGA</text></>;
  return <path className="g-line" d="M-13 13 L-10 3 L8 -15 L15 -8 L-3 10 Z M-10 3 L-3 10" />;
}

/** Everything in the world that doesn't move with you. */
export default function GameScenery({ done, got, named, night, playing, onHouse }) {
  return (
    <>
      {/* Primary 2: the house appears once you have something to draw it with. */}
      <g data-action="house" onClick={onHouse} className={`g-house${done[0] ? ' is-drawn' : ''}${night ? ' is-night' : ''}`}>
        <rect x="0" y="-160" width="200" height="160" fill="transparent" />
        <g transform="translate(-47 -193) scale(0.66)">
          <StoryDrawing id="house" width="400" height="360" night={night} className={done[0] ? 'is-drawn' : ''} />
        </g>
      </g>

      {/* Mum's computer */}
      <g transform={`translate(${SPACING} 0)`}>
        <path className="g-line" d="M-6 -52 L176 -52 M4 -52 L4 0 M166 -52 L166 0" />
        <rect className="g-fill" x="18" y="-152" width="136" height="92" rx="4" />
        <rect className="g-soft" x="28" y="-142" width="116" height="72" />
        <path className="g-line" d="M70 -60 L66 -52 L108 -52 L104 -60" />
        {NAMES.map((name, i) => (
          <text key={name} className="g-mono" x="38" y={-122 + i * 20}>
            {named > i ? titleCase(name) : name}
          </text>
        ))}
        <g className="g-birds" transform="translate(-40 -172)">
          <path className="g-thin" d="M4 12 Q10 3 16 12 Q22 3 28 12 M42 22 Q47 15 52 22 Q57 15 62 22 M70 6 Q75 -1 80 6 Q85 -1 90 6" />
        </g>
      </g>

      {/* Secondary school: the board fills as you collect your name. */}
      <g transform={`translate(${2 * SPACING} 0)`}>
        <rect className="g-fill" x="-105" y="-98" width="210" height="66" />
        <path className="g-line" d="M-80 -32 L-92 0 M80 -32 L92 0" />
        {['N', 'a', 'g', 'a'].map((letter, i) => (
          <g key={i} transform={`translate(${-45 + i * 30} -54)`}>
            <path className="g-thin" d="M-10 8 L10 8" />
            {got.has(`letter-${i}`) && <text className="g-letter" textAnchor="middle">{letter}</text>}
          </g>
        ))}
      </g>

      {/* My own computer */}
      <g transform={`translate(${3 * SPACING} 0)`} className={playing ? 'is-playing' : ''}>
        <path className="g-line" d="M16 -48 L180 -48 M28 -48 L28 0 M168 -48 L168 0" />
        <rect className="g-fill" x="42" y="-134" width="116" height="78" rx="4" />
        <path className="g-line" d="M30 -48 L42 -56 L158 -56 L170 -48" />
        {Array.from({ length: 11 }, (_, i) => (
          <rect key={i} className="g-bar" x={52 + i * 9} y="-68" width="5" height="4" style={{ '--i': i }} />
        ))}
        {done[3] && <text className="g-small" x="52" y="-119">attempt_one</text>}
      </g>

      {/* Nigeria Maritime University, on the water */}
      <g transform={`translate(${4 * SPACING} 0)`}>
        <path className="g-thin" d="M-210 14 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" />
        <path className="g-line" d="M-120 0 L-120 20 M-40 0 L-40 20 M40 0 L40 20 M120 0 L120 20" />
        <g className="g-boat" transform="translate(150 -34)">
          <path className="g-fill" d="M0 14 L96 14 L82 32 L18 32 Z" />
          <path className="g-line" d="M28 14 L28 -2 L66 -2 L66 14 M48 -2 L48 -18 L62 -12 L48 -8" />
        </g>
        {done[4] ? (
          <g transform="translate(18 -150) rotate(-3)">
            <rect x="0" y="0" width="92" height="112" className="g-photo" />
            <image href="/story/nametag.webp" x="6" y="6" width="80" height="92" preserveAspectRatio="xMidYMid slice" />
          </g>
        ) : (
          <path className="g-thin" d="M60 0 L60 -70 M34 -96 L88 -96 L88 -70 L34 -70 Z" />
        )}
      </g>

      {/* The blank page */}
      <g transform={`translate(${5 * SPACING} 0)`}>
        <path className="g-line" d="M46 0 L70 -44 M150 0 L126 -44 M98 -44 L98 0" />
        <rect className="g-fill" x="42" y="-140" width="112" height="96" />
        {done[5] && <path className="g-line g-scribble" pathLength="1" d="M58 -70 C70 -120 90 -60 100 -96 S130 -120 138 -82 S112 -62 96 -74" />}
        <path className="g-line" d="M192 0 L192 -54 M168 -76 L220 -76 L232 -65 L220 -54 L168 -54 Z" />
        <text className="g-small" x="194" y="-61" textAnchor="middle">the end</text>
      </g>

      {/* gates */}
      {Array.from({ length: PLACES - 1 }, (_, i) => (
        <g key={i} transform={`translate(${gateX(i)} 0)`} className={`g-gate${done[i] ? ' is-open' : ''}`}>
          {/* a low fence that drops out of the way */}
          <g className="g-bars">
            <path className="g-fill" d="M-20 0 L-20 -58 L-14 -66 L-8 -58 L-8 0 M8 0 L8 -58 L14 -66 L20 -58 L20 0" />
            <path className="g-line" d="M-26 -44 L26 -44 M-26 -18 L26 -18" />
          </g>
        </g>
      ))}

      {KEYS.map((key) => (
        <g key={key.id} data-go={key.x} data-jump="1" transform={`translate(${key.x} 0)`} className={`g-key${done[key.place] ? ' is-done' : ''}`}>
          <rect x="-34" y="-30" width="68" height="34" fill="transparent" />
          <rect className="g-fill" x="-26" y="-12" width="52" height="12" rx="3" />
          <text className="g-small" textAnchor="middle" y="-19">{key.label}</text>
        </g>
      ))}

      {ITEMS.filter((item) => !got.has(item.id)).map((item) => (
        <g key={item.id} data-go={item.x} data-jump="1" transform={`translate(${item.x} ${item.y})`}>
          <circle r="28" fill="transparent" />
          <g className="g-item">
            <Icon item={item} />
          </g>
        </g>
      ))}
    </>
  );
}
