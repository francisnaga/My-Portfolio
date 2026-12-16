import React from 'react';

/** Subtle monochrome status pill announced to assistive tech. */
export default function Toast({ message }) {
  return (
    <div
      className={`toast${message ? ' is-visible' : ''}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {message && (
        <>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span>{message}</span>
        </>
      )}
    </div>
  );
}
