"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, LoaderCircle, X } from "lucide-react";
import { createContext, useContext, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useVisit } from "./visit";

const Signup = createContext<{ open: () => void; emailInvites: boolean } | null>(null);

export function InviteButton({ compact = false }: { compact?: boolean }) {
  const signup = useContext(Signup);
  const label = signup?.emailInvites
    ? (compact ? "Quero testar" : "Pedir convite de teste")
    : (compact ? "Entrar na lista" : "Entrar na lista de espera");
  return (
    <button type="button" onClick={signup?.open} aria-haspopup="dialog"
      className={compact ? "cta cta-small" : "cta"}>
      {label} {compact ? <ArrowUpRight /> : <ArrowRight />}
    </button>
  );
}

export function Waitlist({ children, emailInvites }: { children: ReactNode; emailInvites: boolean }) {
  const visit = useVisit();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "saved">("idle");
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState(false);

  function openSignup() {
    document.querySelectorAll("video, audio").forEach((node) => {
      if (node instanceof HTMLMediaElement) node.pause();
    });
    dialog.current?.showModal();
    if (state !== "saved") visit?.capture("web_invite_opened");
    input.current?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const body = Object.fromEntries(new FormData(event.currentTarget));
    if (!input.current?.validity.valid) {
      setInvalid(true);
      setError("Digite um e-mail válido, como nome@exemplo.com.");
      input.current?.focus();
      return;
    }
    setError("");
    setInvalid(false);
    setState("sending");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(10000),
      });
      if (response.ok && (await response.json()).ok === true) {
        setState("saved");
        if (!body.website) visit?.capture("web_waitlist_accepted");
        return;
      }
      if (response.status === 400) {
        setError("Confira se o e-mail está completo e tente de novo.");
        setInvalid(true);
        input.current?.focus();
      } else if (response.status === 429) {
        setError("Muitas tentativas. Espere um minuto e tente de novo.");
      } else {
        setError("Não deu pra salvar seu e-mail. Tente de novo em instantes.");
      }
    } catch {
      setError("Não deu pra confirmar o cadastro. Confira sua conexão e tente de novo.");
    }
    setState("idle");
  }

  return (
    <Signup.Provider value={{ open: openSignup, emailInvites }}>
      {children}
      <dialog ref={dialog} aria-labelledby="signup-heading" className="signup"
        onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}>
        <div className="signup-inner">
          <button type="button" className="close" aria-label="Fechar" onClick={() => dialog.current?.close()}><X /></button>
          {emailInvites ? (
            <>
              <Image unoptimized alt="" src="/art/hello.webp" width="120" height="120" />
              <h2 id="signup-heading">Quer testar o Holy?</h2>
              <p>Peça um convite pelo e-mail <strong>ajuda@theholy.app</strong>. Os primeiros testes serão no iPhone com iOS 26 ou mais recente.</p>
              <a className="cta" onClick={() => visit?.capture("web_invite_email_clicked")}
                href="mailto:ajuda@theholy.app?subject=Quero%20testar%20o%20Holy%20no%20iPhone">Abrir meu e-mail <ArrowUpRight /></a>
              <small>Você pode revisar a mensagem antes de enviar. <a href="/privacidade#lista-de-espera">Privacidade</a></small>
            </>
          ) : state === "saved" ? (
            <div role="status" className="thanks">
              <Image unoptimized src="/art/nice.webp" width="168" height="168" alt="Nice to meet you!" />
              <h2 id="signup-heading">Você está na lista!</h2>
              <p>Quando chegar sua vez de testar o Holy, o convite vai pro seu e-mail.</p>
              <button className="cta" type="button" onClick={() => dialog.current?.close()}>Voltar ao Holy</button>
            </div>
          ) : (
            <>
              <Image unoptimized alt="" src="/art/hello.webp" width="120" height="120" />
              <h2 id="signup-heading">Entre na lista<br /> de espera</h2>
              <p>Quer testar o Holy no iPhone? A gente te avisa quando chegar sua vez.</p>
              <form noValidate onSubmit={submit}>
                <label htmlFor="email">Seu e-mail</label>
                <input ref={input} id="email" name="email" type="email" autoComplete="email"
                  inputMode="email" required maxLength={254} readOnly={state === "sending"}
                  aria-invalid={invalid} aria-describedby="signup-error signup-purpose"
                  placeholder="voce@exemplo.com" onChange={() => { setInvalid(false); setError(""); }} />
                <input type="text" name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <p id="signup-error" role="alert">{error}</p>
                <button type="submit" className="cta" disabled={state === "sending"}>
                  {state === "sending" ? <>Salvando… <LoaderCircle className="spin" /></> : <>Quero meu convite <ArrowRight /></>}
                </button>
                <small id="signup-purpose">Usamos seu e-mail só para o convite. <a href="/privacidade#lista-de-espera" target="_blank" rel="noopener">Privacidade</a></small>
              </form>
            </>
          )}
        </div>
      </dialog>
    </Signup.Provider>
  );
}
