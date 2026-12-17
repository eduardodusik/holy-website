"use client";

import { ArrowUp, Check, Pause, RotateCcw, Volume2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { HandDemo } from "./hand";

// The same two posts support both the silent walkthrough and independent practice.
const scenes = [
  {
    prompt: "Como Pedro pede socorro?",
    reference: "Mateus 14:30 · WEB",
    answers: ["Lord, save me!", "Lord, wait for me!"],
    correct: 0,
    hint: "Wait é esperar. Tente pedir ajuda.",
    response: "Senhor, salva-me!",
    audio: "/media/save.m4a",
  },
  {
    prompt: "Como oferecer um lugar?",
    reference: "Mensagem da Jo",
    answers: ["I’ll call you.", "Sure! Here’s a seat."],
    correct: 1,
    hint: "Call é ligar. Procure a palavra seat.",
    response: "Thanks for the seat!",
    audio: "/media/seat.m4a",
  },
];
const beats = [3150, 2900, 3000, 2700];

export function Preview() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [beat, setBeat] = useState<number | null>(null);
  const [audioError, setAudioError] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const firstView = useRef(true);

  const guided = beat !== null;
  const sceneIndex = guided ? Math.floor(beat / 2) : index;
  const scene = scenes[sceneIndex];
  const selected = guided ? (beat % 2 ? scene.correct : null) : choice;
  const done = selected === scene.correct;
  const jo = sceneIndex === 1;

  useEffect(() => {
    const prefersStill = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dialog = document.querySelector("dialog");
    function stop() {
      audio.current?.pause();
      setBeat(null);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .25) stop();
      else if (firstView.current && !prefersStill.matches && !document.hidden && !dialog?.open) {
        firstView.current = false;
        setBeat(0);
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
    if (beat === null) return;
    const timer = setTimeout(() => {
      setBeat(beat === beats.length - 1 ? null : beat + 1);
    }, beats[beat]);
    return () => clearTimeout(timer);
  }, [beat]);

  function practice(next: number, answer: number | null = null) {
    firstView.current = false;
    audio.current?.pause();
    setAudioError(false);
    setIndex(next);
    setChoice(answer);
    setBeat(null);
  }

  return (
    <div className="preview" ref={stage} role="region" aria-label="Experimente uma lição do Holy">
      <div className="preview-screen">
        <div className="island" />
        <div className="exercise" key={sceneIndex} onFocusCapture={() => {
          if (guided) practice(sceneIndex, selected);
        }}>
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
            <div className="quiz-title" aria-live={guided ? "off" : "polite"}>
              {selected === null ? scene.prompt : done ? (jo ? "A Jo agradeceu!" : scene.response) : scene.hint}
            </div>
            {scene.answers.map((answer, i) => (
              <button type="button" key={answer} lang="en" className={"option " + (selected === i ? done ? "hit" : "miss" : "")}
                onClick={() => practice(sceneIndex, i)}>
                {answer} {selected === i && done && <Check />}
                {guided && !done && i === scene.correct && <HandDemo step="pick" />}
              </button>
            ))}
            <div className="exercise-actions">
              <audio ref={audio} src={scene.audio} preload="none" />
              <button type="button" aria-label={jo ? "Ouvir a pergunta da Jo" : "Ouvir o pedido de Pedro"} onClick={() => {
                practice(sceneIndex, selected);
                audio.current?.play().catch(() => setAudioError(true));
              }}><Volume2 />{audioError ? "Tentar" : "Ouvir"}</button>
              {done && <button type="button" aria-label="Tentar de novo" onClick={() => practice(sceneIndex)}><RotateCcw /></button>}
              <button type="button" aria-label="Próximo exercício" onClick={() => practice(1 - sceneIndex)}>Próximo <ArrowUp /></button>
            </div>
          </div>
        </div>
        {guided && done && <HandDemo step="flick" />}
        {guided && <button type="button" className="stop-preview" aria-label="Parar exemplo e praticar"
          onClick={() => practice(sceneIndex)}><Pause fill="currentColor" /></button>}
        {!guided && <button type="button" className="stop-preview replay" aria-label="Rever demonstração do Holy"
          onClick={() => { practice(0); setBeat(0); }}><RotateCcw /></button>}
      </div>
    </div>
  );
}
