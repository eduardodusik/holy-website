"use client";

import { ArrowUp, Check, Pause, RotateCcw, Volume2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { HandDemo } from "./hand";
import { ChooseFirst, CutSlice, Offer, type Guest } from "./trail-exercises";

const scenes = [
  {
    prompt: "Como Pedro pede socorro?",
    reference: "Mateus 14:30 · WEB",
    answers: ["Lord, save me!", "Lord, wait for me!"],
    correct: 0,
    hint: "Wait é esperar. Tente pedir ajuda.",
    response: "Senhor, salva-me!",
  },
  {
    prompt: "Como oferecer um lugar?",
    reference: "Mensagem da Jo",
    answers: ["I’ll call you.", "Sure! Here’s a seat."],
    correct: 1,
    hint: "Call é ligar. Procure a palavra seat.",
    response: "Thanks for the seat!",
  },
];

// Each duration holds a visible action or its consequence before the next gesture.
const tour = [
  { page: "cut", times: [1650, 3400] },
  { page: "guest", times: [2000, 2150] },
  { page: "offer", times: [1200, 690, 690, 690, 690, 690, 850, 2800] },
  { page: "peter", times: [3150, 2900] },
  { page: "seat", times: [3000, 2700] },
] as const;

export function Preview() {
  const [position, setPosition] = useState({ index: 0, step: 0 });
  const [playing, setPlaying] = useState(false);
  const [guest, setGuest] = useState<Guest>("Jo");
  const [choice, setChoice] = useState<number | null>(null);
  const [revision, setRevision] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const firstView = useRef(true);
  const { index, step } = position;
  const { page, times } = tour[index];
  const jo = page === "seat";
  const trail = page !== "peter" && !jo;
  const scene = scenes[jo ? 1 : 0];
  const selected = choice ?? (step ? scene.correct : null);
  const done = selected === scene.correct;
  const lastBeat = step === times.length - 1;

  useEffect(() => {
    const prefersStill = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dialog = document.querySelector("dialog");
    function stop() {
      audio.current?.pause();
      setPlaying(false);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .25) stop();
      else if (firstView.current && !prefersStill.matches && !document.hidden && !dialog?.open) {
        firstView.current = false;
        setPlaying(true);
      }
    }, { threshold: .25 });
    observer.observe(stage.current!);
    dialog?.addEventListener("toggle", stop);
    document.addEventListener("visibilitychange", stop);
    prefersStill.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      dialog?.removeEventListener("toggle", stop);
      document.removeEventListener("visibilitychange", stop);
      prefersStill.removeEventListener("change", stop);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (lastBeat && index === tour.length - 1) setPlaying(false);
      setPosition(lastBeat ? { index: (index + 1) % tour.length, step: 0 } : { index, step: step + 1 });
    }, times[step]);
    return () => clearTimeout(timer);
  }, [index, step, times, lastBeat, playing]);

  function takeOver() {
    firstView.current = false;
    setPlaying(false);
  }

  function show(next: number) {
    takeOver();
    audio.current?.pause();
    setChoice(null);
    setAudioError(false);
    setPosition({ index: next % tour.length, step: 0 });
    setRevision((value) => value + 1);
  }

  const recording = {
    cut: ["share", "Ouvir Let’s share"],
    guest: [guest === "Jo" ? "jo-first" : "nico-first", "Ouvir a ordem da entrega"],
    offer: ["for-you", "Ouvir This is for you"],
    peter: ["save", "Ouvir o pedido de Pedro"],
    seat: ["seat", "Ouvir a pergunta da Jo"],
  }[page];

  const actions = (
    <div className="exercise-actions">
      <audio ref={audio} src={"/media/" + recording[0] + ".m4a"} preload="none" />
      <button type="button" aria-label={recording[1]} onClick={() => {
        takeOver();
        setAudioError(false);
        const player = audio.current;
        player?.play().catch((error: DOMException) => {
          if (audio.current === player && error.name !== "AbortError") setAudioError(true);
        });
      }}><Volume2 />{audioError ? "Tentar" : "Ouvir"}</button>
      {!trail && done && <button type="button" aria-label="Tentar de novo" onClick={() => show(index)}><RotateCcw /></button>}
      <button type="button" aria-label="Próximo exercício" onClick={() => show(index + 1)}>Próximo <ArrowUp /></button>
    </div>
  );

  return (
    <div className="preview" ref={stage} role="region" aria-label="Experimente uma lição do Holy">
      <div className="preview-screen">
        <div className="island" />
        <div className={trail ? "exercise trail-exercise" : "exercise"} key={page + revision}
          onPointerDownCapture={takeOver} onFocusCapture={takeOver}>
          {trail ? (
            <>
              <h2 className="trail-title">A última fatia</h2>
              {page === "cut" && <CutSlice step={step} playing={playing} />}
              {page === "guest" && <ChooseFirst step={step} playing={playing} guest={guest}
                choose={(name) => { audio.current?.pause(); setGuest(name); }} />}
              {page === "offer" && <Offer guest={guest} step={step} playing={playing} />}
              {actions}
            </>
          ) : (
            <>
              <div className="art">
                <Image unoptimized loading="eager" src={jo ? "/art/terrace.webp" : "/art/peter.webp"}
                  alt={jo ? "Uma cadeira livre ao lado da mesa" : done ? "" : "Pedro afundando no mar"} fill />
                {jo ? (
                  <div className="from-jo">
                    <Image unoptimized src="/art/jo.svg" alt="Jo" width="80" height="80" />
                    <span lang="en">{done ? scene.response : "Can I sit with you?"}</span>
                  </div>
                ) : (
                  <Image unoptimized loading="eager" className={"rescue" + (done ? " shown" : "")}
                    src="/art/rescue.webp" alt={done ? "Jesus segura a mão de Pedro" : ""} fill />
                )}
                <span className="source">{scene.reference}</span>
              </div>
              <div className="exercise-body">
                <div className="quiz-title" aria-live={playing ? "off" : "polite"}>
                  {selected === null ? scene.prompt : done ? (jo ? "A Jo agradeceu!" : scene.response) : scene.hint}
                </div>
                {scene.answers.map((answer, i) => (
                  <button type="button" key={answer} lang="en" className={"option " + (selected === i ? done ? "hit" : "miss" : "")}
                    onClick={() => setChoice(i)}>
                    {answer} {selected === i && done && <Check />}
                    {playing && !done && i === scene.correct && <HandDemo step="pick" />}
                  </button>
                ))}
                {actions}
              </div>
            </>
          )}
        </div>
        {playing && lastBeat && <HandDemo step="flick" />}
        <button type="button" className={"stop-preview" + (playing ? "" : " replay")}
          aria-label={playing ? "Parar exemplo e praticar" : "Rever demonstração do Holy"}
          onClick={() => {
            if (playing) show(index);
            else {
              show(0);
              setGuest("Jo");
              setPlaying(true);
            }
          }}>
          {playing ? <Pause fill="currentColor" /> : <RotateCcw />}
        </button>
      </div>
    </div>
  );
}
