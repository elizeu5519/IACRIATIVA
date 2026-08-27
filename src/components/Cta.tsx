import { LINKS } from "../data";
import { useReveal, useScramble, useReducedMotion } from "../hooks";
import AccessButtons from "./AccessButtons";
import { Corners } from "./Icons";

export function FinalCta() {
  const reduced = useReducedMotion();
  const { ref, shown } = useReveal<HTMLDivElement>(0.25);
  const title = useScramble("UM PROMPT.", shown, reduced, 40);

  return (
    <section id="comecar" className="relative py-24 md:py-36 border-t border-line/60 overflow-hidden">
      {/* giant background word */}
      <span
        aria-hidden="true"
        className="absolute -top-6 right-0 font-display font-black text-[26vw] leading-none text-transparent select-none pointer-events-none"
        style={{ WebkitTextStroke: "1px rgba(0,229,255,0.08)" }}
      >
        CRIE
      </span>

      <div ref={ref} className="relative mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-hot mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-hot pulse-dot" /> matrículas abertas — turma 2026
          </p>
          <h2 className="font-display font-black text-4xl md:text-6xl lg:text-7xl uppercase leading-[1.02] text-ink">
            Sua primeira obra está a{" "}
            <span className="text-lime whitespace-nowrap">{title || "\u00A0"}</span>
            <br />
            <span className="text-outline">de distância.</span>
          </h2>
          <p className="text-dim text-lg leading-relaxed mt-6 max-w-xl">
            Entre agora, receba o acesso imediato ao curso e ao grupo VIP. Enquanto você pensa,
            alguém está gerando a imagem que você imaginou.
          </p>
        </div>

        <div className={`rv ${shown ? "rv-in" : ""} relative mt-12 inline-block`}>
          <Corners />
          <div className="p-5 md:p-7 border border-line bg-panel/70">
            <AccessButtons size="lg" />
            <p className="font-mono text-[11px] text-faint mt-4 flex flex-wrap gap-x-5 gap-y-1">
              <span><span className="text-lime">✓</span> acesso imediato</span>
              <span><span className="text-lime">✓</span> comunidade ativa</span>
              <span><span className="text-lime">✓</span> atualizações inclusas</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-abyss/80">
      <div className="mx-auto max-w-6xl px-5 py-12 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display font-black text-xl tracking-wide text-ink">
            OKLEIN<span className="text-neon">.AI</span>
            <span className="blink text-lime">_</span>
          </p>
          <p className="text-dim text-sm leading-relaxed mt-3 max-w-sm">
            IA CRIATIVA — Do Prompt à Imagem. O curso para quem quer parar de admirar arte gerada por IA
            e começar a criar a própria.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint mb-3">// navegue</p>
          <ul className="space-y-2 text-sm">
            {[
              ["Galeria mutável", "#galeria"],
              ["O método", "#metodo"],
              ["Arsenal do curso", "#arsenal"],
              ["Começar agora", "#comecar"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-dim hover:text-neon transition-colors">
                  → {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint mb-3">// conecte</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-dim hover:text-amber transition-colors">
                ↗ Instagram — @okleinai
              </a>
            </li>
            <li>
              <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="text-dim hover:text-lime transition-colors">
                ↗ Grupo VIP no WhatsApp
              </a>
            </li>
            <li>
              <a href={LINKS.curso} target="_blank" rel="noopener noreferrer" className="text-dim hover:text-neon transition-colors">
                ↗ Quero o curso
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/70">
        <div className="mx-auto max-w-6xl px-5 py-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] text-faint">© 2026 OKLEIN.AI — todos os pixels reservados.</p>
          <p className="font-mono text-[11px] text-faint">
            feito com <span className="text-neon">&lt;prompts&gt;</span> e café ☕
          </p>
        </div>
      </div>
    </footer>
  );
}
