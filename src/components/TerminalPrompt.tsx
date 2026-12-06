"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { hero, site, terminal } from "@/content";

/** Línea de terminal: escribe un comando sola y además acepta comandos del usuario. */
export default function TerminalPrompt() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const touched = useRef(false);
  const hideTimer = useRef<number>(0);

  // Efecto de tecleo del comando inicial
  useEffect(() => {
    const cmd = hero.initialCommand;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(cmd);
      return;
    }
    let i = 0;
    let interval = 0;
    const timeout = window.setTimeout(() => {
      interval = window.setInterval(() => {
        if (touched.current) return window.clearInterval(interval);
        i++;
        setValue(cmd.slice(0, i));
        if (i >= cmd.length) window.clearInterval(interval);
      }, 85);
    }, 700);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  const show = (text: string, ms = 5000) => {
    setOutput(text);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setOutput(null), ms);
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setValue("");
    if (cmd === "clear") return setOutput(null);
    if (cmd === "whoami") return show(terminal.whoami);
    if (cmd === "help" || cmd === "?") return show(terminal.help);
    if (["ls", "projects", "proyectos", "cd proyectos", "cd projects"].includes(cmd)) {
      show(terminal.projects);
      return router.push("/projects");
    }
    if (["cv", "open cv", "cat cv"].includes(cmd)) {
      show(terminal.cv);
      return router.push("/cv");
    }
    if (["contact", "email", "mail"].includes(cmd)) {
      show(terminal.contact);
      window.location.href = `mailto:${site.email}`;
      return;
    }
    if (cmd === "sudo" || cmd.startsWith("sudo ")) return show(terminal.sudo);
    if (cmd.startsWith("rm ")) return show(terminal.rm);
    show(terminal.notFound(cmd));
  };

  const width = `${Math.min(Math.max(value.length + 1, 7), 41)}ch`;

  return (
    <div
      className="word relative block cursor-text font-mono text-[13px] text-zinc-500"
      style={{ "--d": "0ms" } as CSSProperties}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex max-w-full flex-wrap items-baseline gap-x-1.5 gap-y-1">
        <span className="text-accent" aria-hidden>
          ➜
        </span>
        <span className="text-zinc-400">{hero.promptUser}</span>
        <span aria-hidden>~</span>
        <input
          ref={inputRef}
          value={value}
          maxLength={40}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Terminal: escribe help para ver los comandos"
          className="min-w-[7ch] max-w-full bg-transparent p-0 text-zinc-300 caret-accent outline-none"
          style={{ width }}
          onFocus={() => (touched.current = true)}
          onChange={(e) => {
            touched.current = true;
            setValue(e.target.value);
          }}
          onKeyDown={(e) => e.key === "Enter" && run(value)}
        />
      </div>
      {output && (
        <p className="pointer-events-none absolute left-0 top-full mt-1.5 whitespace-nowrap font-mono text-[12px] text-zinc-500">
          {output}
        </p>
      )}
    </div>
  );
}
