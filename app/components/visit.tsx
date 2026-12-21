"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { v7 } from "uuid";
import { placementFor, type WebEvent } from "@/lib/attribution";
import styles from "./visit.module.css";

type Visit = ReturnType<typeof startVisit>;
const CurrentVisit = createContext<Visit | null>(null);

function startVisit() {
  const visit = v7();
  const placement = placementFor(location.search);
  const controller = new AbortController();

  function capture(event: WebEvent) {
    if (controller.signal.aborted) return;
    void fetch("/api/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...event, visit, placement }),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
      signal: controller.signal,
    }).catch(() => { /* Never block navigation or retry events. */ });
  }

  capture({ event: "$pageview" });
  return { capture, stop: () => controller.abort() };
}

export function useVisit() {
  return useContext(CurrentVisit);
}

export function VisitMeasurement({ children }: { children: ReactNode }) {
  const [visit, setVisit] = useState<Visit | null>(null);
  const [notice, setNotice] = useState<"top" | "bottom" | null>("top");

  function choose(allow: boolean) {
    visit?.stop();
    setVisit(allow ? startVisit() : null);
    setNotice(null);
  }

  const choice = (
    <aside className={styles.notice} aria-label="Análise do site">
      <p>
        <strong>Medir visitas e cliques com o PostHog?</strong>{" "}
        <a href="/privacidade#analise-do-site" target="_blank" rel="noopener">Saiba mais</a>
      </p>
      <div>
        <button type="button" onClick={() => choose(false)}>Recusar</button>
        <button type="button" onClick={() => choose(true)}>Permitir</button>
      </div>
    </aside>
  );

  return (
    <CurrentVisit.Provider value={visit}>
      {notice === "top" && choice}
      {children}
      {notice === "bottom" ? choice : (
        <div className={styles.settings}>
          <button type="button" onClick={() => visit ? choose(false) : setNotice("bottom")}>
            {visit ? "Desativar análise do site" : "Opções de análise do site"}
          </button>
        </div>
      )}
    </CurrentVisit.Provider>
  );
}
