import { useEffect, useMemo, useState } from "react";
import AccessButtons from "./components/AccessButtons";
import { FinalCta, Footer } from "./components/Cta";
import Gallery, { SwapModal } from "./components/Gallery";
import { InstagramIcon, WhatsAppIcon } from "./components/Icons";
import { Marquee, StatsStrip } from "./components/Marquee";
import Method from "./components/Method";
import PromptConsole from "./components/PromptConsole";
import Skills from "./components/Skills";
import { GALLERY, LINKS } from "./data";
import { useImageStore, useReducedMotion, useScramble } from "./hooks";

/* ================= ambient background ================= */
function Background() {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${15 + Math.random() * 80}%`,
        size: 1.5 + Math.random() * 2.2,
        dur: 7 + Math.random() * 11,
        delay: -Math.random() * 12,
        color: ["rgba(0,229,255,0.75)", "rgba(200,255,61,0.65)", "rgba(255,176,32,0.6)"][i % 3],
      })),
    []
  );

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-void" />
      <div className="absolute inset-0 bg-grid" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(720px 480px at 12% 6%, rgba(0,229,255,0.11), transparent 70%), radial-gradient(680px 520px at 88% 30%, rgba(200,255,61,0.06), transparent 70%), radial-gradient(900px 600px at 50% 108%, rgba(0,229,255,0.08), transparent 72%)",
        }}
      />
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
      <div className="absolute inset-0 noise-layer" />
    </div>
  );
}

/* ================= nav ================= */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        scrolled ? "border-line bg-void/90 backdrop-blur-md shadow-[0_10px_40px_-18px_rgba(0,229,255,0.3)]" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-4">
        <a href="#topo" className="font-display font-black text-lg tracking-wide text-ink flex items-center gap-1">
          <span className="w-2 h-2 bg-neon pulse-dot" />
          OKLEIN<span className="text-neon">.AI</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
          <a href="#galeria" className="hover:text-neon transition-colors">galeria</a>
          <a href="#metodo" className="hover:text-lime transition-colors">método</a>
          <a href="#arsenal" className="hover:text-amber transition-colors">arsenal</a>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="btn-hop w-9 h-9 grid place-items-center border border-line2 text-amber hover:border-amber hover:shadow-[0_0_20px_rgba(255,176,32,0.4)] cursor-pointer"
          >
            <InstagramIcon className="w-4.5 h-4.5" />
          </a>
          <a
            href={LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="btn-hop w-9 h-9 grid place-items-center border border-line2 text-lime hover:border-lime hover:shadow-[0_0_20px_rgba(200,255,61,0.4)] cursor-pointer"
          >
            <WhatsAppIcon className="w-4.5 h-4.5" />
          </a>
          <a
            href={LINKS.curso}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hop hidden sm:inline-flex items-center bg-neon text-void font-display font-bold text-[11px] uppercase tracking-widest px-4 h-9 cursor-pointer hover:shadow-[0_0_26px_rgba(0,229,255,0.6)]"
          >
            Quero o curso
          </a>
        </div>
      </div>
    </header>
  );
}

/* ================= hero ================= */
function Hero({ onSwapConsole, consoleSwapped, consoleSrc }: {
  onSwapConsole: (originalSrc: string) => void;
  consoleSwapped: boolean;
  consoleSrc: string | null;
}) {
  const reduced = useReducedMotion();
  const title = useScramble("IA CRIATIVA", true, reduced, 42);

  return (
    <section id="topo" className="relative pt-28 md:pt-36 pb-16 md:pb-20">
      {/* vertical side label */}
      <p
        aria-hidden="true"
        className="hidden xl:block absolute left-4 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.5em] text-faint"
        style={{ writingMode: "vertical-rl" }}
      >
        oklein.ai — sistema de criação v7.2
      </p>

      <div className="mx-auto max-w-6xl px-5 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-lime border border-lime/40 bg-lime/[0.06] px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-lime pulse-dot" /> matrículas abertas
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-dim border border-line2 px-3 py-1.5">
              turma 2026
            </span>
          </div>

          <h1 className="font-display font-black uppercase leading-[0.98]">
            <span className="block text-5xl md:text-7xl xl:text-[84px] text-ink tracking-tight">
              {title || "\u00A0"}
            </span>
            <span className="block mt-2 text-3xl md:text-5xl xl:text-6xl">
              <span className="text-outline">DO PROMPT</span>{" "}
              <span className="text-lime">À IMAGEM</span>
            </span>
          </h1>

          <p className="text-dim text-lg leading-relaxed mt-6 max-w-lg">
            O curso completo do <strong className="text-ink">OKLEIN.AI</strong> para você dominar a geração de
            imagens com inteligência artificial — do primeiro prompt ao acabamento profissional que vende.
          </p>

          <AccessButtons className="mt-8" />

          <p className="font-mono text-[11px] text-faint mt-7 flex items-center gap-3 flex-wrap">
            <span className="flex -space-x-1.5">
              <span className="w-5 h-5 rounded-full border border-void bg-neon/80" />
              <span className="w-5 h-5 rounded-full border border-void bg-lime/80" />
              <span className="w-5 h-5 rounded-full border border-void bg-amber/80" />
            </span>
            +3.500 alunos já criam mundos com IA
            <span className="kbd">ao lado, o gerador ao vivo ↓</span>
          </p>
        </div>

        <div className="lg:col-span-6">
          <PromptConsole onSwap={(slot, src) => { void slot; onSwapConsole(src); }} swapped={consoleSwapped} overrideSrc={consoleSrc} />
          <p className="font-mono text-[11px] text-faint mt-3 text-center">
            simulação interativa — digite seu próprio prompt e aperte <span className="text-lime">gerar</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ================= app ================= */
export default function App() {
  const { map, save, remove, clearAll } = useImageStore();
  const [consoleModal, setConsoleModal] = useState<{ originalSrc: string } | null>(null);

  /* if the saved image is identical to the original, just drop the override */
  const handleSave = (slot: string, src: string) => {
    const original =
      slot === "console" ? consoleModal?.originalSrc : GALLERY.find((g) => g.id === slot)?.src;
    if (original && src === original) remove(slot);
    else save(slot, src);
  };

  return (
    <div className="relative min-h-screen text-ink font-body antialiased">
      <Background />
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero
            onSwapConsole={(originalSrc) => setConsoleModal({ originalSrc })}
            consoleSwapped={Boolean(map["console"])}
            consoleSrc={map["console"] ?? null}
          />
          <Marquee />
          <StatsStrip />
          <Gallery overrides={map} onSave={handleSave} onClearAll={clearAll} />
          <Method />
          <Skills />
          <FinalCta />
        </main>
        <Footer />
      </div>

      {consoleModal && (
        <SwapModal
          slot="console"
          label="gerador"
          originalSrc={consoleModal.originalSrc}
          currentSrc={map["console"] ?? consoleModal.originalSrc}
          onSave={handleSave}
          onClose={() => setConsoleModal(null)}
        />
      )}
    </div>
  );
}


