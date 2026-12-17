"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./landscape.module.css";

// As in JourneySky, vary the phase of each wing, leaf and reflection.
const glints = [[6, 50], [32, 64], [45, 73], [54, 45], [59, 37], [91, 41], [96, 58]];
const ripples = [[32, 72], [36, 71], [39, 69], [41, 71], [45, 72], [47, 74],
  [50, 70], [52, 68], [54, 73], [55, 71], [56, 66], [58, 70], [60, 67]];

export function Landscape({ children }: { children: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = layer.current!;
    const hero = scene.parentElement!;
    const intro = hero.querySelector<HTMLElement>(".intro")!;
    const friends = hero.querySelector<HTMLElement>(".friends")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const signup = document.querySelector("dialog");
    let visible = false;

    // In the stacked layout the sky between the CTA and phone varies with line wrapping.
    function placeFlock() {
      const start = intro.offsetTop + intro.offsetHeight;
      const gap = friends.offsetTop - start;
      scene.style.setProperty("--flight", (start + Math.max(18, gap * .5 - 4)) + "px");
    }
    function sync() {
      scene.dataset.active = String(visible && !reduced.matches && !document.hidden && !signup?.open);
    }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const size = new ResizeObserver(placeFlock);
    [hero, intro, friends].forEach((element) => size.observe(element));
    intersection.observe(hero);
    reduced.addEventListener("change", sync);
    signup?.addEventListener("toggle", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      size.disconnect();
      intersection.disconnect();
      reduced.removeEventListener("change", sync);
      signup?.removeEventListener("toggle", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div className={styles.landscape} ref={layer} aria-hidden="true" data-active="false">
      <div className="panorama">
        <div className={styles.painting}>
          {children}
          <div className={styles.lake}>
            {ripples.map(([x, y], i) => (
              <i key={x} style={{ left: x + "%", top: y + "%", animationDelay: -i * .79 + "s" }} />
            ))}
          </div>
        </div>
      </div>
      <div className={styles.sky}>
        <div className={styles.flock}>
          {[0, 1, 2].map((i) => (
            <svg key={i} viewBox="0 0 22 14" style={{ animationDelay: -i * .23 + "s" }}>
              <path d="M1 4 Q7 2 11 9 Q14 2 21 2 Q14 5 11 13 Q7 6 1 4Z" />
            </svg>
          ))}
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={styles.leaf} style={{ animationDelay: -(i + .75) * 2.5 + "s" }}>
            <svg viewBox="0 0 30 15" style={{ animationDelay: -i * .63 + "s" }}>
              <path d="M1 9Q12 -5 29 5Q17 20 1 9Z" />
              <path d="M1 9Q17 5 29 5Q17 20 1 9Z" fill="#ffe595" opacity=".38" />
            </svg>
          </div>
        ))}
        {glints.map(([x, y], i) => (
          <svg className={styles.glint} key={x} viewBox="-8 -10 16 20"
            style={{ left: x + "%", top: y + "%", animationDelay: -i * 1.19 + "s" }}>
            <path d="M0 -10Q0 0 8 0Q0 0 0 10Q0 0 -8 0Q0 0 0 -10Z" />
          </svg>
        ))}
      </div>
    </div>
  );
}
