/** A pencil stick figure. CSS swings the limbs while the page is being walked. */
export default function Walker({ uniform, pencil }) {
  return (
    <svg viewBox="0 0 60 120" className="walker-figure" aria-hidden="true" fill="none">
      <circle cx="30" cy="18" r="13" />
      <path d="M31 31 L30 74" />
      <path className="limb arm arm-a" d="M31 42 L19 66" />
      <g className="limb arm arm-b">
        <path d="M31 42 L43 66" />
        {pencil && <path d="M40 76 L52 50 L55 45 L56 51 L44 77 Z" className="thin" />}
      </g>
      <path className="limb leg leg-a" d="M30 74 L20 116 L13 117" />
      <path className="limb leg leg-b" d="M30 74 L42 116 L50 117" />
      {uniform && <path d="M20 40 L27 37 M35 37 L43 40 M34 50 L40 50" className="thin" />}
    </svg>
  );
}
