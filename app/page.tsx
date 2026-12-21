import Image from "next/image";
import { Plus } from "lucide-react";
import { emailInvites, questions, structuredData } from "@/lib/site";
import { webMeasurement } from "@/lib/web-measurement";
import { VisitMeasurement } from "./components/visit";
import { InviteButton, Waitlist } from "./components/waitlist";
import { Album } from "./components/album";
import { Feed } from "./components/feed";
import { Landscape } from "./components/landscape";
import { Preview } from "./components/preview";
import { Story } from "./components/story";

import { Wordmark, Footer } from "./components/site-shell";

function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="headline">
      <Landscape>
        <picture>
          <source media="(max-width: 700px) and (orientation: portrait)" srcSet="/art/valley-mobile.webp" />
          <Image unoptimized alt="" src="/art/valley.webp" fill fetchPriority="high" loading="eager" />
        </picture>
      </Landscape>
      <header>
        <Wordmark />
        <nav aria-label="Seções">
          <a href="#feed">Como funciona</a>
          <a href="#historias">Histórias</a>
          <a href="#stickers">Stickers</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <InviteButton compact />
      </header>
      <div className="intro">
        <h1 id="headline">Aprenda inglês<br />com a <em>Bíblia.
          <svg aria-hidden="true" viewBox="0 0 280 25" preserveAspectRatio="none">
            <path d="M4 19Q112 -8 266 9L277 15Q132 4 5 24Q-1 24 4 19Z" />
          </svg>
        </em></h1>
        <p>No app Holy, você ouve histórias da Bíblia e pratica inglês em conversas do dia a dia.</p>
        <InviteButton />
        <span className="platform">Em breve no iPhone</span>
      </div>
      <div className="friends">
        <div className="friend nico" aria-hidden="true">
          <picture><source media="(prefers-reduced-motion: reduce)" srcSet="/art/nico.svg#still" /><Image unoptimized loading="eager" src="/art/nico.svg" alt="" width={700} height={1020} /></picture>
          <span lang="en">Hi!</span>
        </div>
        <Preview />
        <div className="friend lia" aria-hidden="true">
          <picture><source media="(prefers-reduced-motion: reduce)" srcSet="/art/lia.svg#still" /><Image unoptimized loading="eager" src="/art/lia.svg" alt="" width={780} height={1086} /></picture>
          <span lang="en">Hey!</span>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="duvidas" className="faq">
      <div className="section-wrap">
        <h2>Ficou com <br /> <em>dúvidas?</em></h2>
        <div className="questions">
          {questions.map(({ question, answer }) => (
            <details key={question} name="faq">
              <summary>{question} <Plus aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const landing = (
    <Waitlist emailInvites={emailInvites}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <main>
        <Hero />
        <Feed />
        <Story />
        <Album />
        <FAQ />
        <section className="closing">
          <div>
            <h2>Tem lugar <em>pra você.</em></h2>
            <p>{emailInvites ? "Peça seu convite pra testar o Holy no iPhone." : "Entre na lista pra testar o Holy no iPhone."}</p>
            <InviteButton />
          </div>
        </section>
      </main>
      <Footer />
    </Waitlist>
  );
  return webMeasurement() ? <VisitMeasurement>{landing}</VisitMeasurement> : landing;
}
