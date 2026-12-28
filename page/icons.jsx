import React from "react";
import styles from "./psl.module.css";

/* Stroke icons in the Feather idiom, drawn in the title's own ink. One per
   rules entry, in the order strings.js lists them — the titles are
   translated, the order is the same in all three languages. */

const icon = (children) => (
  <svg
    className={styles.icon}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const RULE_ICONS = [
  /* It writes in your language — a pen */
  icon(<><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></>),
  /* It stays out of real code — the code it stays out of */
  icon(<><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>),
  /* One slot, one run — a single target */
  icon(<><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>),
  /* Pick a model per slot — a chip */
  icon(<><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" /></>),
  /* The name says the language — a tag */
  icon(<><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><path d="M7 7h.01" /></>),
  /* A slot that can look things up — a search */
  icon(<><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></>),
];
