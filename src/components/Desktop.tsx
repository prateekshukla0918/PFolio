import { useState, useEffect, useRef } from "react";
import {
  Folder,
  Terminal as Prompt,
  Trophy,
  FileText,
  Layers,
  Mail,
  Settings,
  Grid2x2,
  Minus,
  Square,
  X,
  LogOut,
} from "lucide-react";
import { Content } from "./Portfolio";
import { projects } from "../config/projects";
import { profile, awards, skills } from "../config/data";
const apps = {
  Projects: Folder,
  Terminal: Prompt,
  Resume: FileText,
  Achievements: Trophy,
  Skills: Layers,
  Contact: Mail,
  Settings,
};
type App = keyof typeof apps;
const names = Object.keys(apps) as App[];
const replies: Record<string, string> = {
  help: "about · projects · skills · achievements · experience · contact · resume · clear · whoami · ls · theme · exit",
  about: profile.summary,
  projects: projects.map((q) => q.name + " — " + q.overview).join("\n"),
  skills: Object.values(skills).join("\n").replaceAll("_", " "),
  achievements: awards.map((a) => a.detail).join("\n"),
  experience: projects.map((q) => q.date + " · " + q.name).join("\n"),
  contact: profile.email,
  whoami: profile.name,
  ls: names.join("   "),
  theme: "Lighting preset advanced.",
  sudo: "Nice try. This studio runs in user space.",
  shuttle: "Hidden achievement unlocked · Lucknow smash",
};
function Terminal({
  open,
  cycle,
  close,
}: {
  open: (app: App) => void;
  cycle: () => void;
  close: () => void;
}) {
  const [value, type] = useState(""),
    [lines, write] = useState<string[]>([]),
    history = useRef<string[]>([]),
    index = useRef(0),
    input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const cmd = value.trim().toLowerCase();
        history.current.push(value);
        index.current = history.current.length;
        type("");
        if (cmd === "exit") return close();
        if (cmd === "resume") open("Resume");
        if (cmd === "theme") cycle();
        write(
          cmd === "clear"
            ? []
            : [
                ...lines,
                "$ " + value,
                Object.hasOwn(replies, cmd)
                  ? replies[cmd]
                  : cmd === "resume"
                    ? "Opening résumé…"
                    : "Unknown command. Try help.",
              ],
        );
      }}
    >
      <pre>
        PrateekOS / Type help to begin.{"\n"}
        {lines.map((s, i) => (
          <span key={i}>
            {s}
            {"\n"}
          </span>
        ))}
      </pre>
      <label>
        ${" "}
        <input
          ref={input}
          autoFocus
          aria-label="Terminal command"
          value={value}
          autoComplete="off"
          onChange={(e) => type(e.target.value)}
          onKeyDown={(e) => {
            if (["ArrowUp", "ArrowDown"].includes(e.key)) {
              e.preventDefault();
              index.current = Math.max(
                0,
                Math.min(
                  history.current.length,
                  index.current + (e.key === "ArrowUp" ? -1 : 1),
                ),
              );
              type(history.current[index.current] || "");
            }
          }}
        />
      </label>
    </form>
  );
}
type Win = { app: App; x: number; y: number; max: boolean; min: boolean };
export default function Desktop({
  initial,
  close,
  settings,
  cycle,
}: {
  initial: string;
  close: () => void;
  settings: React.ReactNode;
  cycle: () => void;
}) {
  const [wins, set] = useState<Win[]>([
      {
        app: initial === "Terminal" ? "Terminal" : "Projects",
        x: 0,
        y: 0,
        min: false,
        max: false,
      },
    ]),
    [menu, toggle] = useState(false);
  const drag = useRef<number[] | null>(null);
  function open(app: App) {
    toggle(false);
    set((list) => {
      const w = list.find((w) => w.app === app);
      return [
        ...list.filter((w) => w.app !== app),
        w
          ? { ...w, min: false }
          : {
              app,
              x: list.length * 14,
              y: list.length * 12,
              min: false,
              max: false,
            },
      ];
    });
  }
  function update(app: App, props?: Partial<Win>) {
    set((list) =>
      props
        ? list.map((w) => (w.app === app ? { ...w, ...props } : w))
        : list.filter((w) => w.app !== app),
    );
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (menu) toggle(false);
        else close();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [menu, close]);
  const icons = names.map((n) => {
    const Icon = apps[n];
    return (
      <button key={n} onClick={() => open(n)}>
        <Icon />
        {n}
      </button>
    );
  });
  return (
    <div className="os" role="dialog" aria-modal="true" aria-label="PrateekOS">
      <div className="icons">{icons}</div>
      {wins.map(({ app, x, y, max, min }, i) => (
        <div
          key={app}
          hidden={min}
          className={"window " + (max ? "max" : "")}
          style={{
            transform: max ? "" : "translate(" + x + "px," + y + "px)",
            zIndex: i + 1,
          }}
          onPointerDownCapture={() => open(app)}
        >
          <div className="titlebar">
            <strong
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = [e.clientX - x, e.clientY - y];
              }}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
              onPointerMove={(e) => {
                if (!drag.current || max) return;
                const rect =
                  e.currentTarget.parentElement!.getBoundingClientRect();
                const dx = (innerWidth - rect.width) / 2,
                  dy = (innerHeight - 54 - rect.height) / 2;
                update(app, {
                  x: Math.max(-dx, Math.min(dx, e.clientX - drag.current[0])),
                  y: Math.max(-dy, Math.min(dy, e.clientY - drag.current[1])),
                });
              }}
            >
              {app}
            </strong>
            <button
              aria-label="Minimize"
              onClick={() => update(app, { min: true })}
            >
              <Minus />
            </button>
            <button
              aria-label="Maximize"
              onClick={() => update(app, { max: !max })}
            >
              <Square />
            </button>
            <button aria-label="Close app" onClick={() => update(app)}>
              <X />
            </button>
          </div>
          <div className="appcontent">
            {app === "Terminal" ? (
              <Terminal open={open} cycle={cycle} close={() => update(app)} />
            ) : app === "Settings" ? (
              settings
            ) : (
              <Content name={app} />
            )}
          </div>
        </div>
      ))}
      {menu && <div className="launcher">{icons}</div>}
      <div className="task">
        <button aria-label="Launch applications" onClick={() => toggle(!menu)}>
          <Grid2x2 />
          <span>PrateekOS</span>
        </button>
        {wins.map(({ app, min }) => {
          const Icon = apps[app];
          return (
            <button
              key={app}
              aria-label={"Restore " + app}
              aria-pressed={!min}
              onClick={() => open(app)}
            >
              <Icon />
            </button>
          );
        })}
        <button aria-label="Exit desktop" onClick={close}>
          <LogOut />
          <span>Return to room</span>
        </button>
      </div>
    </div>
  );
}
