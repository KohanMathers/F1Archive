'use client';

import { useEffect, useState } from 'react';

const VISITS_KEY = 'f1archive.visits';
const SESSION_KEY = 'f1archive.visit-counted';
const CLOSED_KEY = 'f1archive.donate-closed';
const QUIET_DAYS = 30;

function countVisit(): number | null {
  try {
    let n = Number(localStorage.getItem(VISITS_KEY)) || 0;
    if (!sessionStorage.getItem(SESSION_KEY)) {
      sessionStorage.setItem(SESSION_KEY, '1');
      n += 1;
      localStorage.setItem(VISITS_KEY, String(n));
    }
    return n;
  } catch {
    return null;
  }
}

function recentlyClosed(): boolean {
  try {
    const at = Number(localStorage.getItem(CLOSED_KEY));
    return at > 0 && Date.now() - at < QUIET_DAYS * 86_400_000;
  } catch {
    return true;
  }
}

export function DonateBanner({ url, message, after }: { url: string; message: string; after: number }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const n = countVisit();
    if (after > 0 && n !== null && n >= after && !recentlyClosed()) setShow(true);
  }, [after]);

  if (!show) return null;
  const close = () => {
    try {
      localStorage.setItem(CLOSED_KEY, String(Date.now()));
    } catch {
      /* it will show again next visit */
    }
    setShow(false);
  };

  return (
    <aside className="donate-bar" aria-label="Support F1Archive">
      <div className="wrap">
        <p>{message}</p>
        <a className="btn sm primary" href={url} target="_blank" rel="noopener noreferrer" onClick={close}>
          Donate
        </a>
        <button className="notice-close" onClick={close} aria-label="Close" title="Close">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
