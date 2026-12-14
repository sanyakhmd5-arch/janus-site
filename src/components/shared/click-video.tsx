"use client";

import { useState } from "react";
import { useLang, type L } from "@/lib/i18n";
import "./click-video.css";

/* ============================================================
   Lightweight click-to-load video section (no player library).

   Shows a local poster thumbnail with a clear, accessible play
   control; the privacy-enhanced YouTube iframe is mounted only
   after the visitor clicks. Never autoplays on page load.
   ============================================================ */

export function ClickVideo({
  videoId,
  poster,
  title,
  playLabel,
  heading,
}: {
  /** YouTube video ID (privacy-enhanced embed via youtube-nocookie) */
  videoId: string;
  /** locally hosted poster thumbnail (16:9) */
  poster: string;
  /** meaningful descriptive title for the iframe */
  title: L<string>;
  /** visible label for the play control */
  playLabel: L<string>;
  /** optional small section heading — only where it fits the page */
  heading?: L<string>;
}) {
  const { tr } = useLang();
  const [active, setActive] = useState(false);

  return (
    <section className="cv-section">
      <div className="container-site">
        {heading && <h2 className="cv-heading">{tr(heading)}</h2>}
        <div className="cv-frame">
          {active ? (
            <iframe
              className="cv-iframe"
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title={tr(title)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              className="cv-play"
              onClick={() => setActive(true)}
              aria-label={tr(playLabel)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="cv-poster"
                src={poster}
                alt=""
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
              />
              <span className="cv-btn" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
                  <path d="M8 5.3v13.4c0 .8.9 1.3 1.6.9l10.5-6.7c.6-.4.6-1.4 0-1.8L9.6 4.4c-.7-.4-1.6.1-1.6.9z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
