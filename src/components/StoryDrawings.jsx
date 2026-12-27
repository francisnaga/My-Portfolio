/**
 * Hand-built line drawings. Every stroke has pathLength="1" so CSS can draw it in;
 * `--d` staggers the order.
 */

const stroke = (delay = 0, extra = '') => ({
  pathLength: 1,
  className: `ink ${extra}`.trim(),
  style: { '--d': `${delay}s` },
});

function House({ night }) {
  return (
    <>
      <path d="M104 170 L106 292 L284 288 L282 168" {...stroke(0)} />
      <path d="M86 178 L192 82 L304 172 L86 178" {...stroke(0.35)} />
      <path d="M246 122 L245 88 L270 87 L271 144" {...stroke(0.7)} />
      <path d="M176 290 L175 222 L214 221 L215 289 M204 258 L207 258" {...stroke(0.9)} />
      {night && <path d="M124 200 L160 199 L161 234 L125 235 Z M230 198 L266 197 L267 232 L231 233 Z" className="lamp" />}
      <path d="M124 200 L160 199 L161 234 L125 235 Z M142 200 L143 234 M125 217 L160 216" {...stroke(1.2, 'soft')} />
      <path d="M230 198 L266 197 L267 232 L231 233 Z M248 198 L249 232 M231 215 L266 214" {...stroke(1.4, 'soft')} />
      <path d="M256 74 C244 62 270 56 260 44 C252 34 274 28 272 18" {...stroke(1.6, 'soft')} />
      <path d="M40 294 C120 286 250 298 366 288" {...stroke(1.8)} />
      <path d="M52 292 L58 276 L62 292 L70 278 L72 292 M316 290 L322 272 L328 290 L336 276 L338 290" {...stroke(2, 'soft')} />
      {night ? (
        <>
          <path key="moon" d="M348 40 C318 42 310 82 340 94 C352 98 364 94 370 86 C340 90 326 60 348 40" {...stroke(0)} />
          <path d="M290 40 L290 52 M284 46 L296 46 M62 66 L62 76 M57 71 L67 71 M112 36 L112 44 M108 40 L116 40" {...stroke(0.3, 'soft')} />
        </>
      ) : (
        <>
          <circle key="sun" cx="338" cy="66" r="24" {...stroke(2.2)} />
          <path d="M338 30 L338 16 M338 102 L338 116 M302 66 L288 66 M374 66 L386 66 M313 41 L303 31 M363 91 L373 101 M313 91 L303 101 M363 41 L373 31" {...stroke(2.5)} />
        </>
      )}
      <text x="142" y="328" className="print">our house</text>
    </>
  );
}

function ExerciseBook() {
  return (
    <>
      <path d="M92 34 L318 30 L322 326 L96 330 Z" {...stroke(0)} />
      <path d="M118 34 L121 329" {...stroke(0.25)} />
      <path d="M100 62 L112 62 M100 122 L112 121 M101 182 L113 182 M102 242 L114 242 M102 300 L114 299" {...stroke(0.35, 'soft')} />
      <path d="M138 86 L308 84 L309 218 L139 220 Z" {...stroke(0.45)} />
      <path d="M150 160 L296 158 M150 192 L296 190" {...stroke(0.7, 'soft')} />
      <text x="150" y="108" className="print">Name</text>
      <text x="150" y="180" className="print">Subject: software</text>
      <text x="150" y="210" className="print">Class: still learning</text>
      <g transform="translate(188 94) scale(0.6)">
        <path d="M12 62 C14 46 18 28 22 16 C30 30 40 50 46 60 C49 44 53 28 57 13" {...stroke(1, 'hand')} />
        <path d="M84 39 C76 32 66 39 65 50 C64 61 75 65 84 49 L86 37 C85 48 82 61 93 59" {...stroke(1.45, 'hand')} />
        <path d="M122 39 C114 32 104 39 103 50 C102 61 113 64 122 49 L124 37 C123 54 122 70 114 77 C106 83 98 75 108 68 C116 63 128 62 134 58" {...stroke(1.85, 'hand')} />
        <path d="M160 39 C152 32 142 39 141 50 C140 61 151 65 160 49 L162 37 C161 48 158 61 171 59 C178 57 184 52 189 46" {...stroke(2.35, 'hand')} />
      </g>
      <path d="M140 262 C186 250 240 268 304 254" {...stroke(2.7, 'hand')} />
    </>
  );
}

const DRAWN = { house: House, name: ExerciseBook };

export default function StoryDrawing({ id, label, className = '', night, width, height }) {
  const Shape = DRAWN[id];
  return (
    <svg
      viewBox="0 0 400 360"
      width={width}
      height={height}
      className={`sketch ${className}`.trim()}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      fill="none"
    >
      <Shape night={night} />
    </svg>
  );
}
