"use client";

import { ArrowUpRight } from "lucide-react";
import { appStoreLink, type DownloadLocation } from "@/lib/attribution";
import { useVisit } from "./visit";

export function DownloadLink({ location }: { location: DownloadLocation }) {
  const visit = useVisit();
  const compact = location === "header";
  return (
    <a href={appStoreLink} rel="noreferrer"
      className={compact ? "cta cta-small" : "cta"}
      onClick={() => visit?.capture({ event: "web_app_store_clicked", button_location: location })}>
      {compact ? "Baixar o Holy" : "Baixar na App Store"} <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
