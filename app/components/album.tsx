"use client";

import Image from "next/image";
import { BadgeCheck, Heart, RotateCcw, Sparkles } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { PizzaSeal, SliceArt } from "./pizza";
import { DownloadLink } from "./download";
import "./album.css";

function Postcards() {
  return (
    <>
      <div className="postcard seat-card">
        <div>
          <Image unoptimized loading="eager" fetchPriority="low" alt="Jo" src="/art/jo.svg" width={80} height={80} />
          <Heart fill="currentColor" />
        </div>
        <strong lang="en">Sit with me.</strong>
      </div>
      <div className="postcard share-card">
        <div className="picnic">
          <span className="dish"><SliceArt /></span>
        </div>
        <strong lang="en">Let’s share.</strong>
      </div>
    </>
  );
}

type Drag = { pointer: number; x: number; y: number; moved: boolean };

export function Album() {
  const slot = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const [placed, setPlaced] = useState(false);
  const [miss, setMiss] = useState(false);
  const [hover, setHover] = useState(false);
  const loose = useRef<HTMLButtonElement>(null);
  const replay = useRef<HTMLButtonElement>(null);

  function toggle(next: boolean) {
    const from = next ? loose : replay;
    const moveFocus = document.activeElement === from.current;
    setMiss(false);
    setPlaced(next);
    if (moveFocus) {
      requestAnimationFrame(() => (next ? replay : loose).current?.focus({ preventScroll: true }));
    }
  }

  function grab(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || placed) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    setMiss(false);
  }

  function nearSlot(event: PointerEvent<HTMLButtonElement>) {
    const target = slot.current!.getBoundingClientRect();
    const dx = event.clientX - (target.left + target.width / 2);
    const dy = event.clientY - (target.top + target.height / 2);
    return Math.hypot(dx, dy) < target.width * .65;
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const gesture = drag.current;
    if (gesture?.pointer !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.moved && Math.hypot(dx, dy) < 5) return;
    gesture.moved = true;
    const button = event.currentTarget;
    button.dataset.dragging = "true";
    button.style.setProperty("--dx", dx + "px");
    button.style.setProperty("--dy", dy + "px");
    setHover(nearSlot(event));
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    const gesture = drag.current;
    if (gesture?.pointer !== event.pointerId) return;
    drag.current = null;
    const button = event.currentTarget;
    delete button.dataset.dragging;
    button.style.removeProperty("--dx");
    button.style.removeProperty("--dy");
    setHover(false);
    if (event.type !== "pointerup") return;
    if (!gesture.moved || nearSlot(event)) toggle(true);
    else setMiss(true);
  }

  return (
    <section id="stickers" className="album" aria-labelledby="album-title">
      <div className="section-wrap">
        <div className="album-copy">
          <h2 id="album-title">Colecione <em lang="en">stickers.</em></h2>
          <p>Você chamou a Jo pra mesa com <strong lang="en">“Sit with me”</strong>. No fim do capítulo, esse convite vira figurinha no seu álbum.</p>
          <p>Acerte de primeira o desafio de oferecer a pizza pra ganhar o selo especial <strong lang="en">For you!</strong></p>
          <DownloadLink location="album" />
        </div>
        <div className={"album-board" + (placed ? " complete" : "")}>
          <div className="album-paper">
            <div className="binding" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => <i key={i} />)}
            </div>
            <div className="album-header">
              <span>Mesa pra mais um</span>
              <Image unoptimized loading="eager" fetchPriority="low" src="/art/holy.svg" width={74} height={39} alt="Holy" />
            </div>
            <Postcards />
          </div>
          <div ref={slot} aria-hidden="true" className={"sticker-slot" + (hover ? " ready" : "")}>
            {hover ? <BadgeCheck /> : <Sparkles />}
          </div>
          <button className="loose-seal" type="button" ref={loose} aria-label="Colar figurinha For you!"
            disabled={placed} aria-hidden={placed} aria-describedby="album-status"
            onPointerDown={grab} onPointerMove={move} onPointerUp={release}
            onPointerCancel={release} onLostPointerCapture={release}
            onClick={(event) => {
              // Pointer releases handle taps and drops. Native keyboard activation has no click count.
              if (event.detail === 0) toggle(true);
            }}>
            <PizzaSeal />
          </button>
          <div id="album-status" role="status" className="album-status">
            {placed ? (
              <span className="stamp"><BadgeCheck /> Página completa!</span>
            ) : (
              <span className="album-tip">
                {miss ? "Quase! Tente o contorno." : "Toque ou arraste pra colar."}
                <svg aria-hidden="true" viewBox="0 0 80 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <path d="M4 7Q23 50 74 15M56 14L75 14L68 31" />
                </svg>
              </span>
            )}
          </div>
          {placed && <button type="button" className="album-reset" ref={replay} onClick={() => toggle(false)}>
            <RotateCcw size={17} /> Colar de novo
          </button>}
        </div>
      </div>
    </section>
  );
}
