/**
 * Hand-built line drawings for the story. Graphite = the drawing, biro = the handwriting.
 * Every stroke has pathLength="1" so CSS can draw it in; `--d` staggers the order.
 */

const stroke = (delay = 0, extra = '') => ({
  pathLength: 1,
  className: `ink ${extra}`.trim(),
  style: { '--d': `${delay}s` },
});

function House() {
  return (
    <>
      <path d="M104 170 L106 292 L284 288 L282 168" {...stroke(0)} />
      <path d="M86 178 L192 82 L304 172 L86 178" {...stroke(0.35)} />
      <path d="M246 122 L245 88 L270 87 L271 144" {...stroke(0.7)} />
      <path d="M176 290 L175 222 L214 221 L215 289 M204 258 L207 258" {...stroke(0.9)} />
      <path d="M124 200 L160 199 L161 234 L125 235 Z M142 200 L143 234 M125 217 L160 216" {...stroke(1.2, 'soft')} />
      <path d="M230 198 L266 197 L267 232 L231 233 Z M248 198 L249 232 M231 215 L266 214" {...stroke(1.4, 'soft')} />
      <path d="M256 74 C244 62 270 56 260 44 C252 34 274 28 272 18" {...stroke(1.6, 'soft')} />
      <path d="M40 294 C120 286 250 298 366 288" {...stroke(1.8)} />
      <path d="M52 292 L58 276 L62 292 L70 278 L72 292 M316 290 L322 272 L328 290 L336 276 L338 290" {...stroke(2, 'soft')} />
      <circle cx="338" cy="66" r="24" {...stroke(2.2, 'biro')} />
      <path d="M338 30 L338 16 M338 102 L338 116 M302 66 L288 66 M374 66 L386 66 M313 41 L303 31 M363 91 L373 101 M313 91 L303 101 M363 41 L373 31" {...stroke(2.5, 'biro')} />
      <text x="142" y="328" className="print">our house</text>
    </>
  );
}

function OldComputer() {
  return (
    <>
      <path d="M84 50 L318 46 L322 236 L88 240 Z" {...stroke(0)} />
      <path d="M106 70 L296 67 L299 212 L109 215 Z" {...stroke(0.3, 'soft')} />
      <path d="M172 240 L166 266 L238 264 L232 239" {...stroke(0.55)} />
      <path d="M92 282 L310 278 L332 326 L70 330 Z" {...stroke(0.75)} />
      <path d="M102 296 L306 292 M92 312 L318 308" {...stroke(1, 'faintest')} />
      <path d="M108 100 L297 97 M108 130 L297 127 M109 160 L298 157 M109 188 L298 185 M202 69 L205 213" {...stroke(1.2, 'faintest')} />
      <text x="120" y="120" className="print">ada obi</text>
      <text x="218" y="118" className="print">Ada Obi</text>
      <text x="120" y="150" className="print">emeka</text>
      <text x="218" y="148" className="print">Emeka</text>
      <path d="M160 180 C180 200 214 198 236 170" {...stroke(1.7, 'biro')} />
      <path d="M224 172 L238 168 L237 183" {...stroke(2.1, 'biro')} />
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
        <path d="M12 62 C14 46 18 28 22 16 C30 30 40 50 46 60 C49 44 53 28 57 13" {...stroke(1, 'biro')} />
        <path d="M84 39 C76 32 66 39 65 50 C64 61 75 65 84 49 L86 37 C85 48 82 61 93 59" {...stroke(1.45, 'biro')} />
        <path d="M122 39 C114 32 104 39 103 50 C102 61 113 64 122 49 L124 37 C123 54 122 70 114 77 C106 83 98 75 108 68 C116 63 128 62 134 58" {...stroke(1.85, 'biro')} />
        <path d="M160 39 C152 32 142 39 141 50 C140 61 151 65 160 49 L162 37 C161 48 158 61 171 59 C178 57 184 52 189 46" {...stroke(2.35, 'biro')} />
      </g>
      <path d="M140 262 C186 250 240 268 304 254" {...stroke(2.7, 'biro')} />
    </>
  );
}

function Propeller() {
  const blade = 'M200 156 C176 128 166 80 196 54 C232 34 262 72 248 108 C238 134 222 146 214 158';
  return (
    <>
      <path d="M40 180 L360 180" className="guide" />
      <path d="M200 24 L200 336" className="guide" />
      <circle cx="200" cy="180" r="134" className="guide" />
      <circle cx="200" cy="180" r="30" {...stroke(0)} />
      <circle cx="200" cy="180" r="11" {...stroke(0.2)} />
      <path d={blade} {...stroke(0.35)} />
      <path d={blade} transform="rotate(120 200 180)" {...stroke(0.75)} />
      <path d={blade} transform="rotate(240 200 180)" {...stroke(1.15)} />
      <path d="M204 66 C190 92 192 122 204 148 M216 64 C204 90 206 116 210 132" {...stroke(1.6, 'soft')} />
      <path d="M178 196 L192 210 M182 188 L204 210 M190 185 L214 207" {...stroke(1.8, 'soft')} />
      <path d="M66 180 C66 106 126 46 200 46" {...stroke(2, 'biro')} />
      <path d="M186 38 L202 46 L188 58" {...stroke(2.5, 'biro')} />
      <path d="M289 297 L348 295 L349 325 L290 327 Z M348 304 L356 304 L356 317 L349 317" {...stroke(2.6)} />
      <path d="M300 311 L312 311 M306 305 L306 317 M328 311 L340 311" {...stroke(2.8, 'soft')} />
      <path d="M228 194 C262 226 238 292 289 312" {...stroke(3, 'biro')} />
      <text x="34" y="38" className="print">from a dead fan</text>
      <text x="292" y="284" className="print">not my battery</text>
    </>
  );
}

function Terminal() {
  return (
    <>
      <path d="M78 70 L322 66 L326 244 L80 248 Z" {...stroke(0)} />
      <path d="M92 84 L308 81 L311 230 L94 233 Z" {...stroke(0.3, 'soft')} />
      <path d="M78 248 L44 292 L360 288 L326 244" {...stroke(0.55)} />
      <path d="M150 268 L252 266" {...stroke(0.8, 'soft')} />
      <path d="M112 110 L164 109 M130 132 L228 130 M130 154 L196 153 M148 176 L262 174 M130 198 L206 197 M112 214 L140 214" {...stroke(1)} />
      <path d="M176 109 L216 108 M208 153 L258 152" {...stroke(1.5, 'soft')} />
      <path d="M124 176 C130 158 276 152 278 172 C280 192 136 198 128 178" {...stroke(1.9, 'biro')} />
      <path d="M286 190 L296 202 L318 172" {...stroke(2.4, 'biro')} />
      <text x="78" y="52" className="print">music player, attempt one</text>
    </>
  );
}

function Builds() {
  return (
    <>
      <path d="M46 76 L122 74 L125 232 L49 234 Z" {...stroke(0)} />
      <path d="M60 98 L110 97 M60 116 L98 115 M60 140 L110 139 L111 182 L61 183 Z" {...stroke(0.35, 'soft')} />
      <path d="M164 106 L240 104 L243 262 L167 264 Z" {...stroke(0.55)} />
      <path d="M178 128 L228 127 M178 148 L228 147 M178 168 L212 167 M178 210 L228 209 L229 234 L179 235 Z" {...stroke(0.9, 'soft')} />
      <path d="M282 66 L358 64 L361 222 L285 224 Z" {...stroke(1.1)} />
      <path d="M296 188 L312 156 L326 170 L346 116 M296 200 L348 199" {...stroke(1.45, 'soft')} />
      <path d="M90 250 C96 296 168 312 196 282" {...stroke(1.8, 'biro')} />
      <path d="M184 281 L198 280 L197 295" {...stroke(2.2, 'biro')} />
      <path d="M228 282 C258 310 318 292 322 242" {...stroke(2.3, 'biro')} />
      <path d="M311 252 L322 240 L332 253" {...stroke(2.7, 'biro')} />
      <text x="46" y="52" className="print">problem, then screen</text>
    </>
  );
}

function PencilStudy() {
  return (
    <>
      <circle cx="150" cy="190" r="78" {...stroke(0)} />
      <path d="M82 228 C112 262 190 264 222 224" {...stroke(0.5, 'soft')} />
      <path d="M96 236 L120 208 M106 250 L148 204 M122 260 L176 202 M142 265 L198 204 M164 262 L214 208 M188 254 L224 214" {...stroke(0.8, 'soft')} />
      <path d="M180 150 L212 182 M168 162 L218 212 M192 138 L222 168" {...stroke(1.1, 'faintest')} />
      <path d="M102 278 C150 262 262 266 300 280 C262 296 150 298 102 278" {...stroke(1.25, 'soft')} />
      <path d="M180 278 L212 268 M200 286 L246 270 M226 290 L270 274 M254 290 L288 278" {...stroke(1.5, 'faintest')} />
      <g transform="translate(22 -4)">
        <path d="M356 42 L246 176 L224 214 L264 190 L374 56 Z" {...stroke(1.7)} />
        <path d="M246 176 L264 190 M236 193 L246 200 M365 49 L255 183 M338 64 L356 78" {...stroke(2.1, 'soft')} />
      </g>
      <path d="M62 326 C120 308 170 338 232 318 C262 309 292 320 318 312" {...stroke(2.5, 'biro')} />
    </>
  );
}

const DRAWN = { house: House, mum: OldComputer, name: ExerciseBook, engine: Propeller, code: Terminal, build: Builds, pencil: PencilStudy };

export default function StoryDrawing({ id, label, className = '' }) {
  const Shape = DRAWN[id];
  return (
    <svg
      viewBox="0 0 400 360"
      className={`sketch ${className}`.trim()}
      role="img"
      aria-label={label}
      fill="none"
    >
      <Shape />
    </svg>
  );
}
