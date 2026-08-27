import { useCallback, useEffect, useRef, useState } from "react";
import { CONSOLE_DEMOS, type ConsoleDemo } from "../data";
import { useReducedMotion } from "../hooks";
import { BoltIcon, SwapIcon } from "./Icons";

interface Props {
  onSwap: (slot: string, originalSrc: string) => void;
  swapped: boolean;
  overrideSrc?: string | null;
}

type Phase = "typing" | "working" | "done";

const CHIP_LABELS = ["samurai", "dragão", "cidade", "lobo"];

export default function PromptConsole({ onSwap, swapped, overrideSrc = null }: Props) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(reduced ? "done" : "typing");
  const [text, setText] = useState("");
  const [demo, setDemo] = useState<ConsoleDemo>(CONSOLE_DEMOS[0]);
  const [runId, setRunId] = useState(0);
  const [progress, setProgress] = useState(reduced ? 100 : 0);
  const [logs, setLogs] = useState<string[]>(reduced ? ["> render concluído ✓"] : []);
  const [seed, setSeed] = useState(482913756);

  const autoRef = useRef(true);
  const timersRef = useRef<number[]>([]);
  const idxRef = useRef(0);
  const progressRef = useRef(0);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  const addLog = useCallback((line: string) => {
    setLogs((prev) => [...prev.slice(-4), line]);
  }, []);

  const finish = useCallback((d: ConsoleDemo) => {
    setPhase("done");
    setProgress(100);
    progressRef.current = 100;
    setDemo(d);
    setRunId((r) => r + 1);
    setSeed(Math.floor(100000000 + Math.random() * 899999999));
    addLog("> render concluído ✓");
  }, [addLog]);

  const runPipeline = useCallback(
    (d: ConsoleDemo, promptText: string) => {
      setPhase("working");
      setProgress(0);
      progressRef.current = 0;
      setLogs(["> decodificando prompt…", `> modelo ${d.model} carregado`]);
      const iv = window.setInterval(() => {
        progressRef.current = Math.min(progressRef.current + 2.5 + Math.random() * 7, 100);
        const p = progressRef.current;
        setProgress(p);
        if (p > 30 && p < 38) addLog("> difusão latente em curso…");
        if (p > 62 && p < 70) addLog("> refinando texturas e luz…");
        if (p >= 100) {
          window.clearInterval(iv);
          finish(d);
        }
      }, 90);
      timersRef.current.push(iv);
      void promptText;
    },
    [addLog, finish]
  );

  const runTyping = useCallback(
    (d: ConsoleDemo) => {
      setPhase("typing");
      setText("");
      setLogs([]);
      const chars = d.prompt.split("");
      chars.forEach((_, i) => {
        later(() => {
          setText(d.prompt.slice(0, i + 1));
          if (i === chars.length - 1 && autoRef.current) {
            later(() => runPipeline(d, d.prompt), 320);
          }
        }, 26 * i + 200);
      });
      later(() => {
        if (!autoRef.current) return;
      }, 26 * chars.length + 2600);
    },
    [later, runPipeline]
  );

  /* auto demo loop */
  useEffect(() => {
    if (reduced) {
      setDemo(CONSOLE_DEMOS[0]);
      setText(CONSOLE_DEMOS[0].prompt);
      return;
    }
    const loop = () => {
      if (!autoRef.current) return;
      const d = CONSOLE_DEMOS[idxRef.current % CONSOLE_DEMOS.length];
      runTyping(d);
      const totalType = d.prompt.length * 26 + 200;
      later(() => {
        if (!autoRef.current) return;
        later(loop, 3800);
      }, totalType + 3600);
    };
    loop();
    return () => {
      autoRef.current = false;
      clearTimers();
    };
  }, [reduced, runTyping, later, clearTimers]);

  const stopAuto = useCallback(() => {
    autoRef.current = false;
    clearTimers();
  }, [clearTimers]);

  const generate = useCallback(
    (promptText?: string) => {
      stopAuto();
      const p = (promptText ?? text).trim() || demo.prompt;
      if (phase === "working") return;
      const d = CONSOLE_DEMOS[Math.floor(Math.random() * CONSOLE_DEMOS.length)];
      if (reduced) {
        setText(p);
        finish(d);
        return;
      }
      runPipeline(d, p);
    },
    [stopAuto, text, demo, phase, reduced, runPipeline, finish]
  );

  const pickChip = useCallback(
    (i: number) => {
      stopAuto();
      const d = CONSOLE_DEMOS[i];
      idxRef.current = i;
      setText(d.prompt);
      if (reduced) {
        finish(d);
        return;
      }
      runPipeline(d, d.prompt);
    },
    [stopAuto, reduced, runPipeline, finish]
  );

  const statusText = phase === "typing" ? "digitando…" : phase === "working" ? "gerando…" : "concluído";
  const statusColor = phase === "done" ? "text-lime" : phase === "working" ? "text-amber" : "text-neon";

  return (
    <div className="relative border border-line bg-panel/90 shadow-[0_30px_80px_-30px_rgba(0,229,255,0.25)]">
      {/* chrome bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-hot/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-lime/80" />
        </div>
        <p className="font-mono text-[11px] text-faint truncate">oklein://gerador — v7.2</p>
        <p className={`font-mono text-[11px] uppercase tracking-widest ${statusColor} flex items-center gap-1.5`}>
          <span className={`w-1.5 h-1.5 rounded-full bg-current ${phase !== "done" ? "pulse-dot" : ""}`} />
          {statusText}
        </p>
      </div>

      {/* prompt input */}
      <div className="border-b border-line px-4 py-3 flex items-center gap-2">
        <span className="font-mono text-lime text-sm shrink-0">&gt;_</span>
        <input
          type="text"
          value={text}
          onChange={(e) => {
            stopAuto();
            setText(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") generate();
          }}
          placeholder="descreva a imagem dos seus sonhos…"
          aria-label="Campo de prompt"
          className="w-full bg-transparent font-mono text-sm text-ink placeholder:text-faint outline-none"
        />
      </div>

      {/* chips + generate */}
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-2.5">
        {CHIP_LABELS.map((label, i) => (
          <button
            key={label}
            onClick={() => pickChip(i)}
            className="btn-hop font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-line2 text-dim hover:text-neon hover:border-neon/70 cursor-pointer"
          >
            {label}
          </button>
        ))}
        <button
          onClick={() => generate()}
          disabled={phase === "working"}
          className="btn-hop ml-auto inline-flex items-center gap-2 bg-lime text-void font-display font-bold text-xs uppercase tracking-widest px-4 py-1.5 cursor-pointer hover:shadow-[0_0_28px_rgba(200,255,61,0.55)] disabled:opacity-40 disabled:cursor-wait"
        >
          <BoltIcon className="w-3.5 h-3.5" />
          {phase === "working" ? "Gerando" : "Gerar"}
        </button>
      </div>

      {/* output */}
      <div className="relative aspect-[7/6] overflow-hidden bg-abyss">
        {phase === "done" ? (
          <div key={`${demo.id}-${runId}`} className="absolute inset-0 flicker-in">
            <img
              src={overrideSrc ?? demo.src}
              alt={`Resultado gerado: ${demo.prompt}`}
              className="w-full h-full object-cover img-reveal"
            />
            <div key={`scan-${runId}`} className="scan-bar absolute left-0 right-0 h-[3px] bg-neon/90 shadow-[0_0_24px_4px_rgba(0,229,255,0.65)]" />
            {swapped && (
              <span className="absolute top-2 left-2 font-mono text-[10px] uppercase tracking-widest bg-lime text-void px-2 py-0.5">
                personalizada
              </span>
            )}
            <button
              onClick={() => onSwap("console", demo.src)}
              aria-label="Trocar imagem gerada"
              className="btn-hop absolute top-2 right-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest bg-void/80 border border-line2 text-dim px-2.5 py-1.5 hover:text-lime hover:border-lime cursor-pointer"
            >
              <SwapIcon className="w-3.5 h-3.5" /> trocar
            </button>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6">
            <div className="w-14 h-14 border-2 border-neon/40 border-t-neon rounded-full animate-spin" aria-hidden="true" />
            <div className="w-full max-w-xs">
              <div className="h-1.5 bg-line overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-neon to-lime transition-[width] duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="font-mono text-[11px] text-faint mt-2 text-right">{Math.floor(progress)}%</p>
            </div>
          </div>
        )}
        <div className="scanlines absolute inset-0 pointer-events-none" />
      </div>

      {/* meta + logs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-line border-t border-line">
        {[
          ["modelo", demo.model],
          ["seed", String(seed)],
          ["steps", "32"],
          ["cfg", "7.5"],
        ].map(([k, v]) => (
          <div key={k} className="bg-panel px-4 py-2.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">{k}</p>
            <p className="font-mono text-[11px] text-neon truncate">{v}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-4 py-2 min-h-[52px]">
        {logs.map((l, i) => (
          <p key={`${l}-${i}`} className="font-mono text-[11px] text-dim leading-5 truncate">
            <span className="text-lime">›</span> {l}
          </p>
        ))}
        {phase === "typing" && (
          <p className="font-mono text-[11px] text-dim">
            <span className="text-lime">›</span> escrevendo prompt<span className="blink">▊</span>
          </p>
        )}
      </div>
    </div>
  );
}
