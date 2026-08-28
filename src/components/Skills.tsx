import { SKILLS, type Skill } from "../data";
import { useReveal } from "../hooks";
import { SkillIcon } from "./Icons";

const ACCENT_TEXT: Record<Skill["accent"], string> = {
  neon: "text-neon",
  lime: "text-lime",
  amber: "text-amber",
  hot: "text-hot",
};
const ACCENT_BORDER: Record<Skill["accent"], string> = {
  neon: "hover:border-neon/60 hover:shadow-[0_18px_50px_-18px_rgba(0,229,255,0.4)]",
  lime: "hover:border-lime/60 hover:shadow-[0_18px_50px_-18px_rgba(200,255,61,0.35)]",
  amber: "hover:border-amber/60 hover:shadow-[0_18px_50px_-18px_rgba(255,176,32,0.4)]",
  hot: "hover:border-hot/60 hover:shadow-[0_18px_50px_-18px_rgba(255,92,57,0.4)]",
};

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`rv ${shown ? "rv-in" : ""} ${skill.span}`}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      <article
        className={`card-tilt group h-full border border-line bg-panel p-6 hover:bg-panel2 ${ACCENT_BORDER[skill.accent]}`}
      >
        <div className={`inline-flex ${ACCENT_TEXT[skill.accent]}`}>
          <SkillIcon name={skill.icon} className="w-7 h-7 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
        </div>
        <h3 className="font-display font-bold text-base md:text-lg uppercase tracking-wide text-ink mt-4">
          {skill.title}
        </h3>
        <p className="text-dim text-sm leading-relaxed mt-2">{skill.desc}</p>
        {skill.extra && (
          <p className={`font-mono text-[11px] mt-4 px-3 py-2 bg-abyss border border-line ${ACCENT_TEXT[skill.accent]} truncate`}>
            {skill.extra}
          </p>
        )}
      </article>
    </div>
  );
}

export default function Skills() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <section id="arsenal" className="relative py-20 md:py-28 border-t border-line/60">
      <div className="mx-auto max-w-6xl px-5">
        <div ref={ref} className={`rv ${shown ? "rv-in" : ""} max-w-2xl mb-12`}>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-amber mb-3">// arsenal do curso</p>
          <h2 className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.05] text-ink">
            Tudo que você vai <span className="text-outline">dominar</span>
          </h2>
          <p className="text-dim mt-4 leading-relaxed">
            Um arsenal completo de ferramentas e técnicas — do primeiro <span className="font-mono text-neon">/imagine</span> até
            a primeira venda. Sem enrolação, direto no que funciona hoje.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {SKILLS.map((s, i) => (
            <SkillCard key={s.title} skill={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
