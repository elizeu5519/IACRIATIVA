import { useEffect, useRef, useState } from "react";
import { GALLERY, type ArtPiece } from "../data";
import { fileToDataURL, useReveal } from "../hooks";
import { Corners, SwapIcon } from "./Icons";

/* ================= Swap modal ================= */
interface ModalProps {
  slot: string;
  label: string;
  originalSrc: string;
  currentSrc: string;
  onSave: (slot: string, src: string) => void;
  onClose: () => void;
}

export function SwapModal({ slot, label, originalSrc, currentSrc, onSave, onClose }: ModalProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const apply = () => {
    const src = preview ?? url.trim();
    if (!src) {
      setError("Escolha um arquivo ou cole uma URL de imagem.");
      return;
    }
    onSave(slot, src);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-void/85 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Trocar imagem: ${label}`}
    >
      <div
        className="relative w-full max-w-lg border border-line2 bg-panel shadow-[0_40px_120px_-20px_rgba(0,229,255,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <Corners />
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <p className="font-display font-bold text-sm uppercase tracking-wider text-ink">
            Trocar imagem <span className="text-neon">/ {label}</span>
          </p>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="btn-hop font-mono text-dim hover:text-hot text-lg leading-none cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="relative aspect-video overflow-hidden border border-line bg-abyss">
            <img
              src={preview ?? currentSrc}
              alt="Pré-visualização da imagem"
              className="w-full h-full object-cover"
            />
            {preview && (
              <span className="absolute top-2 left-2 font-mono text-[10px] uppercase tracking-widest bg-lime text-void px-2 py-0.5">
                nova imagem
              </span>
            )}
          </div>

          {/* upload */}
          <button
            onClick={() => fileRef.current?.click()}
            className="btn-hop w-full border-2 border-dashed border-line2 hover:border-neon hover:bg-neon/[0.04] px-4 py-4 text-left cursor-pointer group"
          >
            <p className="font-display font-bold text-sm uppercase tracking-wider text-neon group-hover:translate-x-1 transition-transform">
              ↑ Enviar arquivo do dispositivo
            </p>
            <p className="font-mono text-[11px] text-faint mt-1">PNG, JPG ou WEBP — fica salvo neste navegador</p>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              setError("");
              try {
                const dataUrl = await fileToDataURL(f);
                setPreview(dataUrl);
              } catch {
                setError("Não foi possível ler esse arquivo. Tente outro formato.");
              }
            }}
          />

          {/* url */}
          <div>
            <label htmlFor="swap-url" className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
              ou cole uma URL
            </label>
            <input
              id="swap-url"
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError("");
              }}
              placeholder="https://…"
              className="mt-1.5 w-full bg-abyss border border-line2 px-3.5 py-2.5 font-mono text-sm text-ink placeholder:text-faint outline-none focus:border-neon"
            />
          </div>

          {error && <p className="font-mono text-[11px] text-hot">▲ {error}</p>}

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              onClick={apply}
              className="btn-hop flex-1 bg-lime text-void font-display font-bold text-xs uppercase tracking-widest px-4 py-3 cursor-pointer hover:shadow-[0_0_30px_rgba(200,255,61,0.5)]"
            >
              Salvar imagem
            </button>
            <button
              onClick={() => {
                onSave(slot, originalSrc);
                onClose();
              }}
              className="btn-hop border border-line2 text-dim hover:text-amber hover:border-amber font-display font-bold text-xs uppercase tracking-widest px-4 py-3 cursor-pointer"
            >
              Restaurar original
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= Gallery card ================= */
interface CardProps {
  piece: ArtPiece;
  src: string;
  custom: boolean;
  index: number;
  onSwap: (slot: string, originalSrc: string, label: string) => void;
}

function ArtCard({ piece, src, custom, index, onSwap }: CardProps) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const ratioClass =
    piece.ratio === "portrait" ? "aspect-[4/5]" : piece.ratio === "square" ? "aspect-square" : "aspect-[4/3]";

  return (
    <div
      ref={ref}
      className={`rv ${shown ? "rv-in" : ""} mb-5 break-inside-avoid`}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      <article className="card-tilt group relative border border-line bg-panel hover:border-neon/60 hover:shadow-[0_20px_60px_-18px_rgba(0,229,255,0.35)]">
        <div className={`relative overflow-hidden ${ratioClass}`}>
          <img
            src={src}
            alt={piece.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          {/* hover veil */}
          <div className="absolute inset-0 bg-gradient-to-t from-void/95 via-void/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
            <p className="font-mono text-[11px] leading-relaxed text-ink/90 line-clamp-3">“{piece.prompt}”</p>
          </div>
          {/* badges */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-widest bg-void/80 border border-line2 text-dim px-2 py-0.5">
              {piece.model}
            </span>
            {custom && (
              <span className="font-mono text-[10px] uppercase tracking-widest bg-lime text-void px-2 py-0.5 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-void" /> sua versão
              </span>
            )}
          </div>
          <button
            onClick={() => onSwap(piece.id, piece.src, piece.title)}
            aria-label={`Trocar imagem ${piece.title}`}
            className="btn-hop absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 bg-neon text-void font-display font-bold text-[10px] uppercase tracking-widest px-3 py-2 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer hover:shadow-[0_0_26px_rgba(0,229,255,0.7)]"
          >
            <SwapIcon className="w-3.5 h-3.5" /> Trocar
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-line">
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm uppercase tracking-wide text-ink truncate">{piece.title}</h3>
            <p className="font-mono text-[10px] text-faint truncate mt-0.5">{piece.prompt}</p>
          </div>
          <span className="font-mono text-[10px] text-neon shrink-0">#{String(index + 1).padStart(2, "0")}</span>
        </div>
      </article>
    </div>
  );
}

/* ================= Gallery section ================= */
interface GalleryProps {
  overrides: Record<string, string>;
  onSave: (slot: string, src: string) => void;
  onClearAll: () => void;
}

export default function Gallery({ overrides, onSave, onClearAll }: GalleryProps) {
  const [modal, setModal] = useState<{ slot: string; originalSrc: string; label: string } | null>(null);
  const { ref, shown } = useReveal<HTMLDivElement>();
  const customCount = GALLERY.filter((g) => overrides[g.id]).length;

  const currentSrc = (slot: string, original: string) => overrides[slot] ?? original;

  return (
    <section id="galeria" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div ref={ref} className={`rv ${shown ? "rv-in" : ""} flex flex-wrap items-end justify-between gap-6 mb-10`}>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-lime mb-3">// galeria mutável</p>
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.05] text-ink">
              Cada obra abaixo <span className="text-outline-lime">nasceu de um prompt</span>
            </h2>
            <p className="text-dim mt-4 leading-relaxed">
              Passe o mouse sobre qualquer imagem e clique em{" "}
              <span className="font-mono text-neon">TROCAR</span> para colocar as <strong className="text-ink">suas próprias criações</strong> —
              por arquivo ou URL. Tudo fica salvo automaticamente neste navegador, pronto para você mostrar ao mundo como cria.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <p className="font-mono text-[11px] text-faint uppercase tracking-widest">
              {GALLERY.length} obras {customCount > 0 && <span className="text-lime">• {customCount} personalizada{customCount > 1 ? "s" : ""}</span>}
            </p>
            {customCount > 0 && (
              <button
                onClick={onClearAll}
                className="btn-hop border border-line2 text-dim hover:text-hot hover:border-hot font-mono text-[11px] uppercase tracking-widest px-3.5 py-2 cursor-pointer"
              >
                ↺ restaurar todas
              </button>
            )}
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {GALLERY.map((piece, i) => (
            <ArtCard
              key={piece.id}
              piece={piece}
              index={i}
              src={currentSrc(piece.id, piece.src)}
              custom={Boolean(overrides[piece.id])}
              onSwap={(slot, originalSrc, label) => setModal({ slot, originalSrc, label })}
            />
          ))}
        </div>
      </div>

      {modal && (
        <SwapModal
          slot={modal.slot}
          label={modal.label}
          originalSrc={modal.originalSrc}
          currentSrc={currentSrc(modal.slot, modal.originalSrc)}
          onSave={onSave}
          onClose={() => setModal(null)}
        />
      )}
    </section>
  );
}
