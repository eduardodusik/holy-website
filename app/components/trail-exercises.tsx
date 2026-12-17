import Image from "next/image";
import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowRight, Check, Hand, Lightbulb, Send } from "lucide-react";
import { HandDemo } from "./hand";
import { PizzaSeal, SliceArt } from "./pizza";
import "./trail-exercises.css";

export type Guest = "Jo" | "Nico";
type Guide = { step: number; playing: boolean };

export function CutSlice({ step, playing }: Guide) {
  const [cut, setCut] = useState(false);
  const drag = useRef<{ id: number; start: number; width: number } | null>(null);
  const moved = useRef(false);
  const done = cut || step > 0;

  function grab(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || done) return;
    moved.current = false;
    const table = event.currentTarget;
    drag.current = { id: event.pointerId, start: event.clientX, width: table.offsetWidth };
    table.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.start;
    if (Math.abs(dx) < 5 && !moved.current) return;
    moved.current = true;
    const table = event.currentTarget;
    table.dataset.dragging = "true";
    table.style.setProperty("--travel", String(Math.min(1, Math.max(0, dx / (start.width * .62)))));
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
    event.currentTarget.style.removeProperty("--travel");
    if (event.type === "pointerup" && event.clientX - start.start > start.width * .3) setCut(true);
  }

  return (
    <div className="slice-lesson">
      <h3 lang="en">Cut the slice <em>in half.</em></h3>
      <button type="button" className={"cut-table" + (done ? " served" : "")}
        aria-label="Cortar a fatia ao meio" aria-disabled={done}
        onPointerDown={grab} onPointerMove={move} onPointerUp={release}
        onPointerCancel={release} onLostPointerCapture={release}
        onClick={(e) => { if (!done && (!e.detail || !moved.current)) setCut(true); }}>
        <span className="dish">
          <SliceArt />
          <span className="cut-line"><ArrowRight /></span>
          <span className="wheel">
            <Image unoptimized src="/art/cutter.svg" width={120} height={120} alt="" loading="eager" draggable={false} />
            {playing && <HandDemo step="cut" />}
          </span>
        </span>
      </button>
      <div className="cut-note" aria-live={playing ? "off" : "polite"}>
        {done
          ? <span className="one-half" lang="en">One half each!</span>
          : <><Hand /> Toque ou arraste</>}
      </div>
    </div>
  );
}

export function ChooseFirst({ step, playing, guest, choose }: Guide & {
  guest: Guest; choose: (name: Guest) => void;
}) {
  const [picked, setPicked] = useState(false);
  const done = picked || step > 0;
  return (
    <div className="choose-first">
      <h3 lang="en">Who goes <em>first?</em></h3>
      <div className="guest-row">
        {(["Jo", "Nico"] as const).map((name) => (
          <button key={name} type="button" aria-pressed={done && guest === name}
            onClick={() => { choose(name); setPicked(true); }}>
            <span className="guest-image">
              <Image unoptimized loading="eager" alt="" src={name === "Jo" ? "/art/jo.svg" : "/art/nico.svg#still"} fill />
            </span>
            <strong lang="en">{name} first.</strong>
            {done && guest === name && <Check />}
            {playing && !done && name === "Jo" && <HandDemo step="choose" />}
          </button>
        ))}
      </div>
      <p aria-live={playing ? "off" : "polite"}>
        {done ? (guest === "Jo" ? "A Jo vai receber a primeira metade." : "O Nico vai receber a primeira metade.") : "Quem você vai servir primeiro?"}
      </p>
    </div>
  );
}

export function Offer({ guest, step, playing }: Guide & { guest: Guest }) {
  const solution = [guest + ",", "this", "half", "is", "for", "you."];
  const bank = ["me.", "half", "is", guest + ",", "you.", "this", "for"];
  const [manual, setManual] = useState<string[] | null>(null);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [retried, setRetried] = useState(false);
  const [hint, setHint] = useState(false);
  const controls = useRef<HTMLDivElement>(null);
  const draft = manual ?? solution.slice(0, step);
  const correct = result === "correct" || (manual === null && step > solution.length);

  // Follow the real button positions, including when the bank wraps differently.
  useLayoutEffect(() => {
    const group = controls.current;
    if (!group || !playing) return;
    const target = group.querySelector<HTMLElement>("[data-target]");
    if (!target) return;
    const aim = () => {
      const outer = group.getBoundingClientRect();
      const rect = target.getBoundingClientRect();
      group.style.setProperty("--finger-x", rect.left - outer.left + rect.width / 2 + "px");
      group.style.setProperty("--finger-y", rect.top - outer.top + rect.height * .63 + "px");
    };
    aim();
    const size = new ResizeObserver(aim);
    size.observe(group);
    return () => size.disconnect();
  }, [playing, step]);

  function retry() {
    setManual([]);
    setRetried(true);
    setResult(null);
  }

  return (
    <div className="offer">
      <h3>Ofereça uma metade {guest === "Jo" ? "pra Jo." : "pro Nico."}</h3>
      {hint ? <p className="offer-tip" role="status">Comece pelo nome. <strong lang="en">This half</strong> é “esta metade”.</p> : <div className="jo-chat">
        <Image unoptimized alt="Jo" src="/art/jo.svg" width={40} height={40} />
        <span lang="en">{guest === "Jo" ? "Is this for me?" : "Nico’s ready!"}</span>
      </div>}
      {correct ? (
        <div className="offer-win" role="status">
          <p lang="en">{draft.join(" ")} <Check /></p>
          {retried ? <><strong>Mandou bem!</strong><span>Uma metade pra cada um.</span></> :
            <><PizzaSeal /><strong lang="en" className="sr-only">For you!</strong><span>Figurinha especial!</span></>}
        </div>
      ) : (
        <>
          <div className="offer-draft" role="group" aria-label="Sua oferta" aria-live={playing ? "off" : "polite"}>
            {draft.map((word) => (
              <button key={word} type="button" aria-label={"Remover " + word} disabled={result === "wrong"}
                onClick={() => setManual(draft.filter((token) => token !== word))}>
                <span lang="en">{word}</span>
              </button>
            ))}
          </div>
          {result === "wrong" ? (
            <div className="offer-retry" role="status">
              <p>{draft.includes("me.")
                ? <><strong lang="en">For me</strong> é “pra mim”. Pra oferecer, use <strong lang="en">for you</strong>.</>
                : <>Comece pelo nome. Depois vem <strong lang="en">this half</strong>.</>}</p>
              <button type="button" onClick={retry}>Tentar de novo</button>
            </div>
          ) : (
            <div className="offer-controls" ref={controls}>
              <div className="offer-bank">
                {bank.map((word) => (
                  <button key={word} type="button" lang="en" disabled={draft.includes(word) || draft.length === solution.length}
                    data-target={playing && solution[step] === word ? "" : undefined}
                    onClick={() => setManual([...draft, word])}>
                    {word}
                  </button>
                ))}
              </div>
              <div className="send-row">
                <button type="button" className="offer-send" disabled={draft.length < solution.length}
                  data-target={playing && step === solution.length ? "" : undefined}
                  onClick={() => {
                    setHint(false);
                    setResult(draft.join(" ") === solution.join(" ") ? "correct" : "wrong");
                  }}>
                  <Send /> Enviar
                </button>
                <button className="offer-hint" type="button" aria-label="Dica" aria-expanded={hint}
                  onClick={() => setHint(!hint)}><Lightbulb /></button>
              </div>
              {playing && <HandDemo step="word" pulse={step} />}
            </div>
          )}
        </>
      )}
    </div>
  );
}
