import { LINKS, STEPS } from "../data";
import { useReveal } from "../hooks";
import { ArrowIcon } from "./Icons";

function StepCard({ step, index }: { step: (typeof STEPS)[number]; index: number }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`rv ${shown ? "rv-in" : ""}`} style={{ transitionDelay: `${index * 70}ms` }}>
      <article className="card-tilt group relative border border-line bg-panel hover:border-lime/50 p-6 md:p-8 overflow-hidden">
        <span
          aria-hidden="true"
          className="absolute -top-5 -right-2 font-display font-black text-[110px] leading-none text-transparent select-none"
          style={{ WebkitTextStroke: "1.5px rgba(200,255,61,0.16)" }}
        >
          {step.n}
        </span>
        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lime">etapa {step.n}</p>
          <h3 className="font-display font-bold text-xl md:text-2xl uppercase tracking-wide text-ink mt-2 group-hover:translate-x-1 transition-transform duration-300">
            {step.title}
          </h3>
          <p className="text-dim leading-relaxed mt-3 max-w-xl">{step.desc}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {step.tags.map((t) => (
              <span key={t} className="font-mono text-[10px] uppercase tracking-widest text-neon/90 border border-line2 px-2.5 py-1 bg-abyss">
                {t}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

function PromptAnatomy() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`rv ${shown ? "rv-in" : ""} border border-line bg-abyss p-5 mt-6`}>
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-faint mb-3">anatomia do prompt perfeito</p>
      <p className="font-mono text-[13px] leading-7">
        <span className="text-neon">samurai cyberpunk solitário</span>
        <span className="text-faint">,</span>{" "}
        <span className="text-lime">beco de Tóquio sob chuva ácida</span>
        <span className="text-faint">,</span>{" "}
        <span className="text-amber">luz de recorte ciana + névoa volumétrica</span>
        <span className="text-faint">,</span>{" "}
        <span className="text-hot">lente 85mm f/1.4, cinematográfico, 8k</span>
      </p>
      <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-4 pt-4 border-t border-line">
        {[
          ["sujeito", "text-neon"],
          ["ambiente", "text-lime"],
          ["luz", "text-amber"],
          ["estilo & lente", "text-hot"],
        ].map(([label, color]) => (
          <span key={label} className="font-mono text-[10px] uppercase tracking-widest text-faint flex items-center gap-1.5">
            <span className={`w-2 h-2 ${color} bg-current`} style={{ backgroundColor: "currentColor" }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Method() {
  const { ref: headRef, shown: headShown } = useReveal<HTMLDivElement>();

  return (
    <section id="metodo" className="relative py-20 md:py-28 border-t border-line/60">
      <div className="mx-auto max-w-6xl px-5 grid lg:grid-cols-12 gap-12">
        {/* sticky intro */}
        <div className="lg:col-span-5">
          <div ref={headRef} className={`rv ${headShown ? "rv-in" : ""} lg:sticky lg:top-28`}>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-neon mb-3">// como eu crio</p>
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.05] text-ink">
              O método por trás de <span className="text-outline">cada imagem</span>
            </h2>
            <p className="text-dim mt-5 leading-relaxed">
              Não é sorte, nem "dom". É um processo de 4 etapas que eu repito em toda criação — e que você vai
              aprender a executar do zero, mesmo que nunca tenha aberto uma IA generativa.
            </p>
            <a
              href={LINKS.curso}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hop group mt-7 inline-flex items-center gap-2.5 font-display font-bold text-sm uppercase tracking-wider text-lime border-2 border-lime/70 px-5 py-3 hover:bg-lime hover:text-void hover:shadow-[0_10px_40px_-8px_rgba(200,255,61,0.7)] cursor-pointer"
            >
              Aprender o método completo
              <ArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <PromptAnatomy />
          </div>
        </div>

        {/* steps */}
        <div className="lg:col-span-7 space-y-5">
          {STEPS.map((step, i) => (
            <StepCard key={step.n} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
