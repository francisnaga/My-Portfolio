/**
 * A project's screenshots on a lit surface. The whole surface opens them full size.
 * Wide screenshots swap to the phone layout on narrow screens, so the text stays legible.
 */
export default function Shot({ project, onOpen, eager = false }) {
  const [first, second] = project.screens;
  const wide = first.width > first.height;
  const phone = project.phoneScreen;
  const all = phone ? [...project.screens, phone] : project.screens;
  const loading = eager ? 'eager' : 'lazy';

  return (
    <button
      type="button"
      className={`shot${wide ? ' shot--wide' : ' shot--phones'}${second && !wide ? ' shot--pair' : ''}`}
      onClick={() => onOpen({ label: `${project.name} screenshots`, images: all })}
    >
      {wide ? (
        <picture>
          {phone && <source media="(max-width: 640px)" srcSet={phone.src} width={phone.width} height={phone.height} />}
          <img src={first.src} alt={first.alt} width={first.width} height={first.height} loading={loading} decoding="async" />
        </picture>
      ) : (
        [first, second].filter(Boolean).map((screen) => (
          <img key={screen.src} src={screen.src} alt={screen.alt} width={472} height={1024} loading={loading} decoding="async" />
        ))
      )}
      <span className="shot-more">
        View larger<span className="sr-only">: {project.name} screenshots</span>
      </span>
    </button>
  );
}
