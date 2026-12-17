import type { Metadata } from "next";
import localFont from "next/font/local";
import { description, origin, title } from "@/lib/site";
import "./globals.css";

const display = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2", style: "normal", weight: "100 900" },
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2", style: "italic", weight: "100 900" },
  ],
  adjustFontFallback: "Times New Roman",
  variable: "--display",
});
const sans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title, description, siteName: "Holy", locale: "pt_BR", type: "website", url: "/",
    images: [{ url: "/compartilhar.jpg", width: 1200, height: 630, alt: "Holy, aprenda inglês com a Bíblia" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/compartilhar.jpg"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={display.variable + " " + sans.variable}>
      <body>{children}</body>
    </html>
  );
}
