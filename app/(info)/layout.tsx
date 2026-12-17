import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Wordmark, Footer } from "../components/site-shell";
import "./info.css";

export default function InfoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="info" id="inicio">
      <header>
        <Wordmark />
        <Link href="/"><ArrowLeft size={18} /> Página inicial</Link>
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  );
}
