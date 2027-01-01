"use client";
import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, Expand, GitFork, Blocks, Activity } from "lucide-react";
import { projects, type Project, type Flow } from "../config/projects";
import { profile } from "../config/data";

function Architecture({ flow, routing }: { flow: Flow; routing: boolean }) {
  const [active, select] = useState(0),
    [release, promote] = useState(0);
  const middle = flow.middle;
  const nodes = [flow.left, ...middle, flow.right];
  const target = nodes.length - 1;
  const status = [
    "Blue serves traffic. Green is the candidate.",
    "Green passed readiness checks. Blue stays available.",
    "Green failed monitoring. Nginx routes traffic back to blue.",
  ];
  function node(i: number) {
    return (
      <button key={i} aria-pressed={i === active} onClick={() => select(i)}>
        {routing && i === target && release === 1 ? "Green" : nodes[i][0]}
      </button>
    );
  }
  return (
    <div className="blueprint">
      <div className="wires">
        {node(0)}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {middle.map((m, i) => {
            const y = (100 * (i + 0.5)) / middle.length;
            return (
              <path
                key={m[0]}
                d={"M 15 50 C 32 50 29 " + y + " 49 " + y + " S 68 50 85 50"}
                className={
                  active === 0 || active === target || i + 1 === active
                    ? "live"
                    : ""
                }
              />
            );
          })}
        </svg>
        <div>{middle.map((m, i) => node(i + 1))}</div>
        {node(target)}
      </div>
      {routing && (
        <div className="simulation">
          <button
            onClick={() => {
              promote((release + 1) % 3);
              select(target);
            }}
          >
            {["Promote green", "Simulate failure", "Reset simulation"][release]}{" "}
            →
          </button>
          <span aria-live="polite">{status[release]}</span>
        </div>
      )}
      <p aria-live="polite">
        <strong>
          {routing && active === target ? "Routing" : nodes[active][0]}
        </strong>{" "}
        · {nodes[active][1]}
      </p>
    </div>
  );
}
function Study({ project: q }: { project: Project }) {
  const [mode, change] = useState(0);
  return (
    <div className="study">
      <div className="studyIntro">
        <div>
          <small>{q.date}</small>
          <h3>{q.overview}</h3>
          <p>{q.challenge}</p>
          <p>{q.solution}</p>
          <div className="links">
            <a href={q.demo}>
              {q.action}
              <ArrowUpRight />
            </a>
            <a href={profile.links.GitHub + "/" + q.repo}>
              GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
        <div>
          <a
            className="capture"
            href={q.image}
            target="_blank"
            rel="noreferrer"
            aria-label={"Enlarge " + q.name + " screenshot"}
          >
            <Image
              src={q.image}
              width={1500}
              height={1000}
              alt={q.caption}
              unoptimized
            />
            <Expand />
          </a>
          <figcaption>{q.caption}</figcaption>
        </div>
      </div>
      <div className="result">
        <strong title={q.measure}>{q.metric}</strong>
        <span>{q.result}</span>
      </div>
      <div className="diagramTitle">
        <h4>System architecture</h4>
        <div className="choices">
          {q.flows.map((flow, i) => (
            <button
              key={flow.title}
              aria-pressed={mode === i}
              onClick={() => change(i)}
            >
              {flow.title}
            </button>
          ))}
        </div>
      </div>
      <Architecture
        key={mode}
        flow={q.flows[mode]}
        routing={q.name === "DeployForge" && mode === 1}
      />
      <p>{q.scope}</p>
      <div className="stack">
        {q.stack.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}
export function Cases({ initial = 0 }: { initial?: number }) {
  const [index, pick] = useState(initial);
  const q = projects[index];
  return (
    <div className="cases" style={{ "--accent": q.color } as CSSProperties}>
      <div className="selector">
        {projects.map((project, i) => {
          const Icon = [GitFork, Blocks, Activity][i];
          return (
            <button
              key={project.name}
              aria-label={project.name}
              aria-pressed={index === i}
              onClick={() => pick(i)}
            >
              <Icon />
              {project.name}
              <span>{project.overview}</span>
            </button>
          );
        })}
      </div>
      <Study key={index} project={q} />
    </div>
  );
}
