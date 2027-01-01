"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Compass,
  Film,
  BriefcaseBusiness,
  Volume2,
  VolumeX,
  SlidersHorizontal,
  Mouse,
  X,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import dynamic from "next/dynamic";
import { Content, Recruiter, QuickLinks } from "../components/Portfolio";
import { themes, stops, defaults, profile } from "../config/data";
import type { init } from "../scene/engine";
const Desktop = dynamic(() => import("../components/Desktop"));
const num = (i: number) => String(i + 1).padStart(2, "0");
export default function Home() {
  const markers = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null),
    engine = useRef<ReturnType<typeof init> | null>(null),
    tip = useRef<HTMLSpanElement>(null),
    modal = useRef<HTMLDialogElement>(null);
  const [step, go] = useState(0),
    [free, explore] = useState(false),
    [panel, show] = useState(""),
    [settings, set] = useState(defaults),
    [focus, find] = useState(""),
    [loading, load] = useState("Initializing environment"),
    [skip, skipIntro] = useState(false),
    [fallback, fail] = useState(false),
    [sound, setPlayerOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  function theme(i: number) {
    set((s) => ({ ...s, theme: i, weather: i === 1 ? 1 : 0 }));
    localStorage.setItem("studio", String(i));
  }
  function toggle() {
    setPlayerOpen((open) => !open);
  }
  const navigate = useCallback((i: number) => {
    clearTimeout(timer.current);
    show("");
    find("");
    go(Math.max(0, Math.min(9, i)));
  }, []);
  function action(n: string) {
    if (n === "Next" || n === "Back") {
      if (!free) navigate(step + (n === "Next" ? 1 : -1));
      return;
    }
    if (n === "Audio") {
      toggle();
      return;
    }
    if (n === "Power" || n === "Lamp") {
      set((s) =>
        n === "Lamp"
          ? { ...s, lamp: !s.lamp }
          : { ...s, power: !s.power, lights: !s.power },
      );
      return;
    }
    if (n === "Settings") {
      show(n);
      return;
    }
    if (n === "PrateekOS" && !settings.power) {
      set((s) => ({ ...s, power: true, lights: true }));
      return;
    }
    const dest = n.startsWith("Award")
      ? "Achievements"
      : n === "Badminton"
        ? "Sports"
        : ["Terminal", "PrateekOS"].includes(n)
          ? "Projects"
          : n;
    navigate(stops.indexOf(dest));
    find(n);
    timer.current = setTimeout(
      () => show(n === "PrateekOS" || n === "Terminal" ? n : dest),
      matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : n === "PrateekOS"
          ? 920
          : 610,
    );
  }
  const handler = useRef(action);
  useEffect(() => {
    handler.current = action;
  });
  const desktop = ["PrateekOS", "Terminal"].includes(panel);
  useEffect(() => {
    const c = canvas.current!;
    let active = true;
    function lost() {
      fail(true);
    }
    c.addEventListener("webglcontextlost", lost);
    import("../scene/engine")
      .then(({ init }) => {
        if (!active) return;
        const i = Number(localStorage.getItem("studio"));
        if (themes[i])
          set((s) => ({ ...s, theme: i, weather: i === 1 ? 1 : 0 }));
        load("Loading skyline");
        engine.current = init(
          c,
          (n) => handler.current(n),
          (n, x, y) => {
            const el = tip.current;
            if (!el) return;
            el.style.left = Math.min(innerWidth - 165, x + 15) + "px";
            el.style.top = Math.min(innerHeight - 50, y + 15) + "px";
            el.textContent = n.startsWith("Award") ? "Achievements" : n;
          },
          () => load(""),
          lost,
          markers.current!,
        );
      })
      .catch(lost);
    return () => {
      active = false;
      clearTimeout(timer.current);
      engine.current?.dispose();
      c.removeEventListener("webglcontextlost", lost);
    };
  }, []);
  useEffect(() => {
    engine.current?.update({
      free,
      step,
      focus,
      settings,
      paused:
        desktop ||
        fallback ||
        panel === "Projects" ||
        panel === "Infrastructure",
      skip,
    });
  }, [loading, free, step, focus, settings, desktop, fallback, skip, panel]);
  useEffect(() => {
    if (panel && !desktop) {
      modal.current?.showModal();
      modal.current?.scrollTo(0, 0);
    } else modal.current?.close();
    if (desktop) return;
    let last = 0;
    function wheel(e: WheelEvent) {
      if (panel || free || Math.abs(e.deltaY) < 8 || Date.now() - last < 780)
        return;
      last = Date.now();
      handler.current(e.deltaY > 0 ? "Next" : "Back");
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        navigate(panel ? step : 0);
        return;
      }
      if (panel) return;
      if (["ArrowDown", "ArrowRight"].includes(e.key)) navigate(step + 1);
      if (["ArrowUp", "ArrowLeft"].includes(e.key)) navigate(step - 1);
    }
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
    };
  }, [panel, desktop, free, step, navigate]);
  const controls = (
    <>
      <small>Lighting preset</small>
      <div className="choices">
        {themes.map((t, i) => (
          <button
            key={t}
            aria-pressed={settings.theme === i}
            onClick={() => theme(i)}
          >
            {t}
          </button>
        ))}
      </div>
      <small>Weather</small>
      <div className="choices">
        {["Clear", "Rain", "Storm"].map((t, i) => (
          <button
            key={t}
            aria-pressed={settings.weather === i}
            onClick={() => set({ ...settings, weather: i })}
          >
            {t}
          </button>
        ))}
      </div>
      {(["day", "lamp", "lights", "power"] as const).map((k) => (
        <button
          key={k}
          className="row"
          onClick={() => set({ ...settings, [k]: !settings[k] })}
        >
          {k} <span>{settings[k] ? "On" : "Off"}</span>
        </button>
      ))}
    </>
  );
  if (fallback) return <Recruiter />;
  const hero = !free && step === 0;
  return (
    <>
      <main className={"studio " + (hero ? "home" : "inside")}>
        <canvas aria-label="Interactive studio" ref={canvas} />
        <div className="shade" />
        <div ref={markers} className="markers" hidden={!free || !!panel}>
          {[
            "PrateekOS",
            "Programming",
            "Infrastructure",
            "Award0",
            "Award1",
            "Award2",
            "Award3",
            "Badminton",
            "Football",
            "Contact",
            "Lamp",
            "Settings",
            "Skills",
          ].map((n) => (
            <button
              hidden
              key={n}
              title={
                n.startsWith("Award")
                  ? "Achievement " + (Number(n.slice(-1)) + 1)
                  : n
              }
              data-pin={n}
              onClick={() => action(n)}
            />
          ))}
        </div>
        <header inert={desktop}>
          <button
            className="logo"
            onClick={() => {
              navigate(0);
              explore(false);
            }}
          >
            <svg width="36" height="36" viewBox="0 0 36 36">
              <path
                fill="currentColor"
                d="M2 10L7 3H35L24 21H14L9 31H1L12 14H21L24 10Z"
              />
            </svg>
            PRATEEK<span>.EXE</span>
          </button>
          <nav>
            <button
              aria-pressed={!free}
              onClick={() => {
                navigate(0);
                explore(false);
              }}
            >
              <Film />
              Tour
            </button>
            <button
              aria-pressed={free}
              onClick={() => {
                navigate(0);
                explore(true);
              }}
            >
              <Compass />
              Explore
            </button>
            <a href="/recruiter">
              <BriefcaseBusiness />
              Recruiter
            </a>
          </nav>
          <div className="tools">
            <button
              aria-label={
                sound ? "Close Sunflower player" : "Open Sunflower player"
              }
              title="Sunflower · Post Malone & Swae Lee"
              aria-expanded={sound}
              onClick={toggle}
            >
              {sound ? <Volume2 /> : <VolumeX />}
            </button>
            <button
              aria-label="Studio settings"
              onClick={() => show("Settings")}
            >
              <SlidersHorizontal />
            </button>
          </div>
          {sound && (
            <div className="studio-music">
              <iframe
                title="Sunflower — Post Malone & Swae Lee"
                src="https://open.spotify.com/embed/track/3KkXRkHbMCARz0aVfEt68P?theme=0"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              />
              <a
                href="https://open.spotify.com/track/3KkXRkHbMCARz0aVfEt68P"
                target="_blank"
                rel="noreferrer"
              >
                Open Sunflower in Spotify ↗
              </a>
            </div>
          )}
        </header>
        {hero ? (
          <article>
            <small>{profile.role}</small>
            <h1>
              PRATEEK
              <br />
              SHUKLA<span>.</span>
            </h1>
            <p>
              Building intelligent applications, scalable systems, and reliable
              infrastructure.
            </p>
            <div className="actions">
              <button className="primary" onClick={() => show("Projects")}>
                View Projects <ArrowRight />
              </button>
              <button onClick={() => navigate(1)}>Enter My World</button>
            </div>
            <QuickLinks />
          </article>
        ) : (
          <aside inert={desktop}>
            <small>{free ? "Free exploration" : "Cinematic tour"}</small>
            <h2>{stops[step]}</h2>
            {step > 0 && step < 9 ? (
              <button
                className="primary"
                onClick={() => action(step === 2 ? "PrateekOS" : stops[step])}
              >
                {step === 2 ? "Open PrateekOS" : "View " + stops[step]}{" "}
                <ChevronRight />
              </button>
            ) : (
              <p>
                {free
                  ? "Drag to look around · Select an object"
                  : "Beyond the Code."}
              </p>
            )}
          </aside>
        )}
        <span className="tip" ref={tip} />
        <footer inert={desktop}>
          <button
            className="scroll"
            onClick={() => (step || free ? navigate(0) : navigate(1))}
          >
            {step || free ? (
              <>
                <RotateCcw />
                Return to room
              </>
            ) : (
              <>
                <Mouse />
                Scroll to explore
              </>
            )}
          </button>
          <div className="progress">
            <b>{num(step)}</b>
            {stops.map((s, i) => (
              <button
                key={s}
                title={s}
                aria-label={s}
                aria-current={step === i ? "step" : undefined}
                onClick={() => navigate(i)}
              />
            ))}
            10
          </div>
          <div className="tools">
            <button
              aria-label="Previous stop"
              onClick={() => navigate((step + 9) % 10)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next stop"
              onClick={() => navigate((step + 1) % 10)}
            >
              <ArrowRight />
            </button>
          </div>
        </footer>
        {loading && !skip && (
          <div className="boot" role="status">
            <strong>PRATEEK.EXE</strong>
            <small>{loading}…</small>
            <button onClick={() => skipIntro(true)}>Skip intro →</button>
            <a href="/recruiter">Recruiter</a>
          </div>
        )}
        <dialog
          aria-label={panel}
          data-wide={panel === "Projects" || panel === "Infrastructure"}
          ref={modal}
          onCancel={() => navigate(step)}
          onClick={(e) => {
            if (e.target === modal.current) navigate(step);
          }}
        >
          <section>
            <button
              className="close"
              aria-label="Close"
              onClick={() => navigate(step)}
            >
              <X />
            </button>
            <small>Prateek.exe / Studio</small>
            <h2>{panel}</h2>
            {panel === "Settings" ? (
              controls
            ) : (
              <Content
                name={panel}
                award={panel === "Sports" ? 1 : Number(focus.slice(5)) || 0}
              />
            )}
          </section>
        </dialog>
        {desktop && (
          <Desktop
            initial={panel}
            close={() => navigate(0)}
            settings={controls}
            cycle={() => theme((settings.theme + 1) % 4)}
          />
        )}
      </main>
      <a className="skip" inert={desktop} href="/recruiter">
        Read the portfolio without 3D
      </a>
    </>
  );
}
