import React from 'react';

/** Compact monochrome header trigger for the Ctrl/Cmd+K command palette. */
export default function CommandButton({ onClick, shortcutLabel }) {
  return (
    <button
      type="button"
      className="cmd-trigger"
      onClick={onClick}
      aria-label="Open quick navigation menu"
      title="Quick navigation (Ctrl/Cmd + K)"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.3-4.3" />
      </svg>
      <span className="cmd-trigger-label">Menu</span>
      <kbd className="cmd-kbd">{shortcutLabel}</kbd>
    </button>
  );
}
