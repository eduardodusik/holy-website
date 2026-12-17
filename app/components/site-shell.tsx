import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

export function Wordmark() {
  return (
    <Link className="brand" href="/" aria-label="Holy, início">
      <Image unoptimized src="/art/holy.svg" alt="Holy" width={106} height={56} />
    </Link>
  );
}

export function Footer() {
  return (
    <footer>
      <Wordmark />
      <nav aria-label="Informações">
        <Link href="/privacidade">Privacidade</Link>
        <Link href="/termos">Termos de uso</Link>
        <Link href="/suporte">Suporte</Link>
      </nav>
      <a className="back-top" href="#inicio">Voltar ao topo <ArrowUp size={18} /></a>
    </footer>
  );
}
