"use client";

import Image from "next/image";
import { ArrowRight, Hand, Languages, RotateCcw } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";

function Jo() {
  return (
    <svg className="jo" viewBox="0 0 700 560" aria-hidden="true" stroke="#342032" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="348" cy="313" rx="100" ry="19" fill="#672613" stroke="none" opacity=".48" />
      <g className="jo-seated">
        <path fill="#342032" d="M273 149Q346 64 427 147L437 215Q451 254 406 257H286Q252 253 262 205Z" />
        <path fill="#117667" d="M326 216Q289 213 280 250L282 305Q332 329 411 304L410 249Q404 217 369 214Z" />
        <path fill="#fae1a1" d="M281 270Q353 291 411 269L411 284Q342 306 281 283Z" stroke="none" />
        <g className="jo-wave">
          <path fill="#ec955f" d="M386 251Q412 319 464 261L483 219Q505 203 492 190Q498 171 482 179Q472 163 464 182Q442 170 451 201Q430 186 440 214L427 241L409 229Z" />
          <path fill="none" d="M451 201Q467 206 461 216M464 182L466 193M482 179L479 192" />
          <path fill="#169582" d="M373 217Q402 207 430 238L399 269Q377 257 373 246" />
        </g>
        <path fill="#bb5a3b" d="M325 188L323 222Q344 252 372 219L368 194Z" />
        <g className="jo-face">
          <g fill="#342032">
            <circle cx="346" cy="155" r="74" />
            <circle cx="290" cy="135" r="31" /><circle cx="318" cy="109" r="31" />
            <circle cx="368" cy="106" r="31" /><circle cx="405" cy="134" r="33" />
            <circle cx="407" cy="180" r="33" /><circle cx="288" cy="180" r="31" />
          </g>
          <path fill="#ec955f" d="M300 153C290 139 273 177 302 183C315 232 392 222 400 171Q411 130 375 118Q350 156 300 144Z" />
          <circle cx="324" cy="177" r="10" fill="#db684d" stroke="none" />
          <circle cx="389" cy="170" r="9" fill="#db684d" stroke="none" />
          <path fill="#fff7e0" strokeWidth="4" d="M337 179L379 174Q368 203 346 192Z" />
          <path fill="none" strokeWidth="6" d="M325 163Q333 150 341 161M368 159Q375 146 384 156" />
          <path fill="#fff4b2" strokeWidth="3" d="M309 100Q316 118 295 126Q322 126 332 150Q330 124 352 117Q321 119 309 100Z" />
          <circle cx="296" cy="184" r="8" fill="#ffcd4b" />
        </g>
        <path fill="#46558b" d="M281 287Q253 317 297 341L316 428L363 421L351 335H381L402 430L448 420L435 327Q430 295 396 296Q337 306 281 287Z" />
        <path fill="#ec955f" d="M272 246Q225 325 319 304Q353 308 343 287Q344 276 323 276L303 278L306 245Z" />
        <path fill="#169582" d="M309 219Q276 217 264 254L307 267L317 239" />
        <path fill="#fff5dc" d="M318 405L360 398L366 438L327 447ZM403 407L446 400L451 439L412 446Z" />
        <path fill="#f46c43" d="M316 430Q331 438 360 424Q399 439 391 466Q354 477 308 466Q304 455 316 430ZM404 430Q426 441 446 421Q494 435 489 459Q438 474 403 462Z" />
        <path fill="#fff5dc" d="M308 453Q344 461 392 454L390 467Q346 478 307 466ZM403 450Q445 456 489 447L489 460Q445 475 402 463Z" />
        <path fill="none" stroke="#fff5dc" d="M352 438L364 434M359 446L372 441M442 435L452 430M450 443L461 437" />
      </g>
    </svg>
  );
}

export function Story() {
  const [seated, setSeated] = useState(false);
  const [translated, setTranslated] = useState(false);
  const backpack = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ id: number; start: number; width: number } | null>(null);
  const dragged = useRef(false);

  function show(next: boolean) {
    if (!next) backpack.current?.style.removeProperty("--offset");
    setSeated(next);
    setTranslated(false);
  }

  function grab(event: PointerEvent<HTMLSpanElement>) {
    if (!event.isPrimary || event.button !== 0 || seated) return;
    const bag = event.currentTarget;
    bag.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, start: event.clientX, width: bag.offsetWidth };
  }

  function move(event: PointerEvent<HTMLSpanElement>) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.start;
    if (Math.abs(dx) < 6 && !dragged.current) return;
    dragged.current = true;
    const bag = event.currentTarget;
    bag.dataset.dragging = "true";
    bag.style.setProperty("--offset", Math.min(start.width, Math.max(-start.width, dx)) + "px");
  }

  function release(event: PointerEvent<HTMLSpanElement>) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    drag.current = null;
    const bag = event.currentTarget;
    delete bag.dataset.dragging;
    if (event.type === "pointerup" && Math.abs(event.clientX - start.start) > start.width * .24) {
      dragged.current = true;
      show(true);
    } else {
      bag.style.removeProperty("--offset");
    }
  }

  return (
    <section className="story" id="historias" aria-labelledby="story-title">
      <div className="section-wrap">
        <div className="story-copy">
          <h2 id="story-title">Tem lugar <em>pra Jo?</em></h2>
          <div className="story-intro">
            <p aria-hidden={seated}>Em Mateus 25:35, Jesus fala de acolher quem chega. Na história do Holy, a Jo veio sozinha pra noite da pizza.</p>
            <p aria-hidden={!seated}>A Jo sentou com você. Quando o Nico chega, o convite muda de “senta comigo” pra “senta com a gente”.</p>
          </div>
          <div className="story-line" lang={translated ? "pt-BR" : "en"} id="story-prompt" aria-live="polite">
            {seated ? <>
              <span>{translated ? "Senta comigo." : "Sit with me."}</span>
              <ArrowRight aria-hidden="true" />
              <strong>{translated ? "Senta com a gente." : "Sit with us."}</strong>
            </> : translated
              ? <span><strong>Tire a mochila</strong> da cadeira pra Jo se sentar.</span>
              : <span><strong>Move the backpack</strong> so Jo can sit down.</span>}
          </div>
          <button type="button" className="story-translate" onClick={() => setTranslated(!translated)}>
            <Languages size={19} />{translated ? "Ver em inglês" : "Ver em português"}
          </button>
        </div>
        <div className={"scene" + (seated ? " seated" : "")}>
          <Image unoptimized loading="eager" fetchPriority="low" className="terrace" src="/art/terrace.webp" width={1402} height={1122} alt="" />
          <button className="scene-action" type="button" aria-describedby={seated ? undefined : "story-prompt"}
            onPointerDown={() => { dragged.current = false; }}
            onClick={(event) => {
              // Pointer capture can dispatch a click after a completed drag.
              if (event.detail && dragged.current) return;
              show(!seated);
            }}>
            <span className="bag" ref={backpack}
              onPointerDown={grab} onPointerMove={move}
              onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
              <Image unoptimized loading="eager" fetchPriority="low" src="/art/backpack.svg" width={160} height={160} alt="" draggable={false} />
            </span>
            <span className="scene-button">
              {seated ? <><RotateCcw /> <span>Rever a cena</span></> : <><Hand /> Toque ou arraste a mochila</>}
            </span>
          </button>
          {seated && <Jo />}
          <div role="status">
            {seated && <span className="jo-line"><span className="sr-only">Jo disse </span>
              <span lang={translated ? "pt-BR" : "en"}>{translated ? "Obrigada pelo lugar!" : "Thanks for the seat!"}</span>
            </span>}
          </div>
        </div>
      </div>
    </section>
  );
}
