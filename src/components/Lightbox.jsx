import { useEffect, useRef } from 'react';

/** Full-size view of one or more images, in a native dialog. `view` is { label, images } or null. */
export default function Lightbox({ view, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (view && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
  }, [view]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={view?.label}
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop or the empty space around the pictures closes it.
        if (e.target.tagName !== 'IMG' && !e.target.closest('button')) ref.current.close();
      }}
    >
      {view && (
        <form method="dialog">
          <button type="submit" className="btn btn-solid lightbox-close">
            Close
          </button>
          <div className="lightbox-images">
            {view.images.map((image) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                className={image.width > image.height ? 'is-wide' : 'is-tall'}
              />
            ))}
          </div>
        </form>
      )}
    </dialog>
  );
}
