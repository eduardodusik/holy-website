"use client";

import { HandDemo } from "./hand";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowRight, BookOpen, Check, Film, Languages, MessageCircle, Pause, Play, RotateCcw, Volume2 } from "lucide-react";

const entries = [
  { label: "Assistir à história", title: "1 Samuel 3", short: "Vídeo", icon: Film },
  { label: "Responder à Jo", title: "Mensagem da Jo", short: "Conversa", icon: MessageCircle },
  { label: "Ouvir o salmo", title: "Salmo 56:3", short: "Salmo", icon: BookOpen },
];

function Sound({ file, label }: { file: string; label: string }) {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  function play() {
    if (playing) return player.current?.pause();
    setFailed(false);
    player.current?.play().catch(() => setFailed(true));
  }

  return (
    <button className="sound" type="button" onClick={play}>
      <audio ref={player} src={file} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {playing ? <Pause /> : <Volume2 />}{failed ? "Tentar ouvir de novo" : playing ? "Pausar" : label}
    </button>
  );
}

function FilmPost() {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const player = useRef<HTMLVideoElement>(null);

  return (
    <div className={playing ? "film playing" : "film"}>
      <video ref={player} src="/media/samuel.mp4" preload="none" playsInline poster="/art/samuel.webp"
        aria-label="Aqui estou, um vídeo de 1 Samuel 3:4 com legendas" aria-describedby="video-text"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button className="play" onClick={() => {
        if (playing) return player.current?.pause();
        setFailed(false);
        player.current?.play().catch(() => setFailed(true));
      }} aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}>
        {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
      </button>
      {failed && <p className="media-error">Não deu pra tocar o vídeo. Tente de novo.</p>}
      <span id="video-text" className="sr-only">Em 1 Samuel 3:4, Samuel ouve seu nome à noite. Ele responde “Here I am.”, que significa “Aqui estou”.</span>
    </div>
  );
}

const words = ["am.", "I", "Here"];

function ChatPost({ step }: { step: number }) {
  const [attempt, setDraft] = useState<string[]>([]);
  const [result, setResult] = useState<"idle" | "miss" | "hit">("idle");

  const draft = step > 0 ? ["Here", "I", "am."].slice(0, step - 1) : attempt;
  function change(word: string) {
    setDraft(draft.includes(word) ? draft.filter((w) => w !== word) : [...draft, word]);
    setResult("idle");
  }

  return (
    <div className="chat">
      <Image unoptimized src="/art/jo.svg" width="62" height="62" alt="" />
      <h3 lang="en">Where are you?</h3>
      <Sound file="/media/where.m4a" label="Ouvir a Jo" />
      {(step === 5 || (step < 0 && result === "hit")) ? (
        <div className="chat-success" role="status">
          <p lang="en">Here I am. <Check size={17} /></p>
          <p lang="en">I see you!</p>
          <p>Você usou a resposta de Samuel pra avisar que está aqui.</p>
          <Sound file="/media/here.m4a" label="Ouvir a resposta" />
          <button className="again" onClick={() => { setDraft([]); setResult("idle"); }}><RotateCcw size="16" /> Fazer de novo</button>
        </div>
      ) : (
        <>
          <p>A Jo está te procurando.<br />Monte a frase “Aqui estou”.</p>
          <div className="draft" role="group" aria-label="Sua resposta" aria-live="polite">
            {draft.map((word) => <button key={word} aria-label={"Remover " + word} onClick={() => change(word)}><span lang="en">{word}</span></button>)}
          </div>
          <div className="words">
            {words.map((word) => <button lang="en" key={word} disabled={draft.includes(word)} onClick={() => change(word)}>{word}</button>)}
          </div>
          <button className="send" disabled={draft.length !== 3} onClick={() => {
            if (draft.join(" ") === "Here I am.") setResult("hit");
            else { setResult("miss"); setDraft([]); }
          }}>Enviar resposta</button>
          <div className="hint" role="status">{result === "miss" && "Comece com Here. Depois use I antes de am."}</div>
        </>
      )}
    </div>
  );
}

function PsalmPost() {
  const [translated, setTranslated] = useState(false);
  return (
    <div className="psalm">
      <BookOpen aria-hidden="true" />
      <p>{translated ? "Em outras palavras" : "Salmo 56:3 · BSB"}</p>
      <h3 lang={translated ? "pt-BR" : "en"} aria-live="polite" key={String(translated)}>
        {translated ? <>Quando sinto medo, <em>confio em ti.</em></> : <>When I am afraid, <em>I put my trust in You.</em></>}
      </h3>
      <Sound key={translated ? "pt" : "en"} file={translated ? "/media/salmo.m4a" : "/media/psalm.m4a"} label="Ouvir" />
      <button className="translate" onClick={() => setTranslated(!translated)}><Languages />{translated ? "Ver em inglês" : "Ver em português"}</button>
    </div>
  );
}

export function Feed() {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(-1);
  const firstView = useRef(true);
  const post = step < 0 ? selected : step === 0 ? 0 : 1;
  const [direction, setDirection] = useState("forward");
  const phone = useRef<HTMLDivElement>(null);
  const touch = useRef<{x: number; y: number} | null>(null);
  const next = (post + 1) % entries.length;

  function go(index: number) {
    phone.current?.querySelectorAll<HTMLMediaElement>("video,audio").forEach((player) => player.pause());
    setDirection(index === next ? "forward" : "back");
    firstView.current = false;
    setStep(-1);
    setSelected(index);
  }

  function stopDemo() {
    firstView.current = false;
    if (step >= 0) {
      setSelected(post);
      setStep(-1);
    }
  }

  useEffect(() => {
    if (step < 0) return;
    const timer = setTimeout(() => {
      if (step === 5) {
        setSelected(0);
        setDirection("back");
        setStep(-1);
      } else {
        setDirection("forward");
        setStep(step + 1);
      }
    }, [2450, 1580, 1020, 1020, 1150, 2310][step]);
    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    const element = phone.current!;
    function stop() {
      element.querySelectorAll<HTMLMediaElement>("video,audio").forEach((player) => player.pause());
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    function interrupt() {
      stop();
      setStep(-1);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) interrupt();
      else if (entry.intersectionRatio >= .65 && firstView.current && !reduced.matches
        && !document.hidden && !document.querySelector("dialog[open]")) {
        firstView.current = false;
        setStep(0);
      }
    }, { threshold: [0, .65] });
    observer.observe(element);
    const dialog = document.querySelector("dialog");
    dialog?.addEventListener("toggle", interrupt);
    reduced.addEventListener("change", interrupt);
    document.addEventListener("visibilitychange", interrupt);
    return () => {
      stop();
      observer.disconnect();
      dialog?.removeEventListener("toggle", interrupt);
      reduced.removeEventListener("change", interrupt);
      document.removeEventListener("visibilitychange", interrupt);
    };
  }, []);

  return (
    <section id="feed" className="feed">
      <div className="section-wrap">
        <div className="feed-copy">
          <h2>Já que você vai <em>rolar o feed…</em></h2>
          <p>Troque uns minutos nas redes por uma história em inglês. Ouça Samuel dizer <strong lang="en">“Here I am”</strong> e use a mesma frase pra responder à Jo no próximo post.</p>
          <div className="post-list" role="group" aria-label="Escolha um post">
            {entries.map(({ icon: Icon, label, short }, i) => (
              <button key={label} onClick={() => go(i)} aria-pressed={post === i} aria-controls="post">
                <Icon size={22} /><span>{label}</span><span className="short">{short}</span><ArrowRight className="arrow" />
              </button>
            ))}
          </div>
        </div>
        <div className="device-stage">
          <div className="device" id="post" ref={phone} role="region" aria-label="Experimente o feed do Holy"
            onPointerDownCapture={stopDemo} onFocusCapture={stopDemo}
            onTouchStart={(event) => {
              const start = event.touches[0];
              touch.current = { x: start.clientX, y: start.clientY };
            }}
            onTouchEnd={(event) => {
              if (!touch.current) return;
              const dx = touch.current.x - event.changedTouches[0].clientX;
              const dy = touch.current.y - event.changedTouches[0].clientY;
              if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) go(dx > 0 ? next : (post + 2) % 3);
              touch.current = null;
            }}>
            <div className="speaker" />
            <div className="screen" onPlayCapture={(event) => {
                phone.current?.querySelectorAll<HTMLMediaElement>("video, audio").forEach((node) => {
                  if (node !== event.target) node.pause();
                });
              }}>
              <div hidden={post !== 0} className={"post " + direction}><FilmPost /></div>
              <div hidden={post !== 1} className={"post " + direction}><ChatPost step={step} /></div>
              <div hidden={post !== 2} className={"post " + direction}><PsalmPost /></div>
              {step >= 0 && step < 5 && <HandDemo step={step} />}
              <div className="post-controls">
                <span aria-live={step >= 0 ? "off" : "polite"}>{entries[post].title}</span>
                <button onClick={() => go(next)} aria-label={"Próximo post, " + entries[next].label}>
                  Próximo <ArrowUp size={18} />
                </button>
              </div>
            </div>
          </div>
          <button className="demo-control" type="button" onClick={() => {
            if (step >= 0) stopDemo();
            else {
              go(0);
              setStep(0);
            }
          }}>
            {step >= 0 ? <><Pause />Parar demonstração</> : <><RotateCcw />Ver demonstração</>}
          </button>
          <Image unoptimized className="sticker" src="/art/ear.webp" width="180" height="180" alt="" />
        </div>
      </div>
    </section>
  );
}
