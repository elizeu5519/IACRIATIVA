import { LINKS } from "../data";
import { ArrowIcon, InstagramIcon, RocketIcon, WhatsAppIcon } from "./Icons";

interface Props {
  size?: "md" | "lg";
  only?: Array<"instagram" | "whatsapp" | "curso">;
  className?: string;
}

export default function AccessButtons({ size = "md", className = "" }: Props) {
  const lg = size === "lg";
  const base = `btn-hop group inline-flex items-center gap-3 font-display font-bold uppercase tracking-wider border-2 cursor-pointer select-none ${
    lg ? "px-7 py-4 text-sm md:text-base" : "px-5 py-3 text-xs md:text-sm"
  }`;

  return (
    <div className={`flex flex-wrap items-center gap-3.5 ${className}`}>
      {/* Instagram */}
      <a
        href={LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir Instagram do OKLEIN.AI"
        className={`${base} border-amber/70 text-amber bg-amber/[0.06] hover:bg-amber hover:text-void hover:shadow-[0_10px_44px_-8px_rgba(255,176,32,0.75)]`}
      >
        <InstagramIcon className={lg ? "w-6 h-6" : "w-5 h-5"} />
        <span>@okleinai</span>
        <ArrowIcon className={`transition-transform duration-300 group-hover:translate-x-1 ${lg ? "w-4 h-4" : "w-3.5 h-3.5"}`} />
      </a>

      {/* WhatsApp */}
      <a
        href={LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Entrar no grupo VIP do WhatsApp"
        className={`${base} border-lime/70 text-lime bg-lime/[0.06] hover:bg-lime hover:text-void hover:shadow-[0_10px_44px_-8px_rgba(200,255,61,0.7)]`}
      >
        <WhatsAppIcon className={lg ? "w-6 h-6" : "w-5 h-5"} />
        <span>Grupo VIP</span>
        <span className={`hidden sm:inline-flex items-center gap-1.5 font-mono normal-case font-medium ${lg ? "text-[11px]" : "text-[10px]"} opacity-70`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current pulse-dot" />
          ao vivo
        </span>
      </a>

      {/* Curso */}
      <a
        href={LINKS.curso}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ir para o curso IA Criativa"
        className={`${base} border-neon bg-neon text-void hover:bg-transparent hover:text-neon hover:shadow-[0_10px_44px_-6px_rgba(0,229,255,0.8)]`}
      >
        <RocketIcon className={lg ? "w-6 h-6" : "w-5 h-5"} />
        <span>Quero o curso</span>
        <ArrowIcon className={`transition-transform duration-300 group-hover:translate-x-1 ${lg ? "w-4 h-4" : "w-3.5 h-3.5"}`} />
      </a>
    </div>
  );
}
