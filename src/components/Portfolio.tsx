"use client";
import Link from "next/link";
import { Cases } from "./Cases";
import { projects } from "../config/projects";
import { useState } from "react";
import { Trophy, Download, Plus, Minus, ArrowUpRight } from "lucide-react";
import { profile as p, stats, skills, usage, awards } from "../config/data";
export function Resume() {
  return (
    <a download href={p.resume}>
      <Download size={16} /> Download Resume
    </a>
  );
}
function Library() {
  const [tech, set] = useState("React");
  const match = projects.filter((q) => q.stack.includes(tech));
  return (
    <>
      <div className="details">
        <strong>{tech}</strong> · {usage[tech]}
        <br />
        {match.map((q) => q.name).join(" · ") || "Skills & coursework"}
      </div>
      {Object.entries(skills).map(([k, v]) => (
        <div key={k}>
          <small>{k}</small>
          <div className="choices">
            {v
              .split(" ")
              .map((t) => t.replaceAll("_", " "))
              .map((t) => (
                <button
                  key={t}
                  aria-pressed={t === tech}
                  onClick={() => set(t)}
                >
                  {t}
                </button>
              ))}
          </div>
        </div>
      ))}
    </>
  );
}
export function Content({ name, award = 0 }: { name: string; award?: number }) {
  const [selected, set] = useState(award);
  switch (name) {
    case "About":
      return (
        <>
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
          <p>{p.education}</p>
          <Resume />
        </>
      );
    case "Projects":
      return <Cases />;
    case "Skills":
      return <Library />;
    case "Sports":
    case "Achievements":
      return (
        <>
          {awards.map((a, i) =>
            name === "Sports" && ![1, 2].includes(i) ? null : (
              <div key={a.title}>
                <button
                  className="row"
                  aria-expanded={selected === i}
                  onClick={() => set(i === selected ? -1 : i)}
                >
                  {i === 0 ? (
                    <>
                      <Trophy /> {a.title} · National Winner
                    </>
                  ) : (
                    a.title
                  )}
                  {selected === i ? <Minus /> : <Plus />}
                </button>
                {selected === i && (
                  <>
                    {i !== 3 && <p>{a.detail}</p>}
                    {i === 0 && (
                      <a className="evidence" href={p.sih}>
                        View team achievement <ArrowUpRight />
                      </a>
                    )}
                    {i === 3 && <Content name="Programming" />}
                  </>
                )}
              </div>
            ),
          )}
        </>
      );
    case "Infrastructure":
      return (
        <>
          <small>Local deployment lab · Simulated rack lights</small>
          <Cases initial={1} />
        </>
      );
    case "Programming":
      return (
        <>
          <small>Competitive programming milestones</small>
          <h3>{stats.solved} problems solved</h3>
          <p>Graphs, trees and dynamic programming</p>
          <div className="links">
            <a href={p.links.LeetCode}>LeetCode · {stats.leetcode} rating ↗</a>
            <a href={p.links.Codeforces}>
              Codeforces · {stats.codeforces} rating ↗
            </a>
          </div>
        </>
      );
    case "Contact":
      return (
        <div className="links">
          <a href={"mailto:" + p.email}>{p.email}</a>
          {Object.entries(p.links).map(([n, u]) => (
            <a key={n} href={u}>
              {n} ↗
            </a>
          ))}
        </div>
      );
    case "Resume":
      return (
        <>
          <Resume />
          <iframe src={p.resume} title="Résumé" />
        </>
      );
  }
}

export function QuickLinks() {
  return (
    <div className="quick">
      <Resume />
      <a href={p.links.GitHub}>GitHub ↗</a>
      <a href={p.links.LinkedIn}>LinkedIn ↗</a>
      <a href={"mailto:" + p.email}>Contact ↗</a>
    </div>
  );
}
export function Recruiter() {
  return (
    <main className="cv">
      <nav>
        <Link href="/">← Studio</Link>
        <a href="#Projects">Projects</a>
        <a href="#Achievements">Achievements</a>
        <a href="#Skills">Skills</a>
      </nav>
      <div className="profile">
        <div>
          <small>{p.role}</small>
          <h1>{p.name}</h1>
          <p>
            Full-stack development · Distributed systems · Cloud & DevOps · AI
            engineering
          </p>
          <QuickLinks />
        </div>
        <a className="winner" href={p.sih}>
          <Trophy />
          <span>
            National Winner<strong>Smart India Hackathon 2025</strong>
          </span>
          <ArrowUpRight />
        </a>
      </div>
      <section id="Projects">
        <h2>Featured projects</h2>
        <Cases />
      </section>
      <section id="Achievements">
        <h2>Achievements</h2>
        <div className="honors">
          {awards.map((a, i) => (
            <div key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.detail}</p>
              {i === 0 && (
                <a className="evidence" href={p.sih}>
                  Team achievement ↗
                </a>
              )}
              {i === 3 && (
                <div className="links">
                  <a href={p.links.LeetCode}>LeetCode ↗</a>
                  <a href={p.links.Codeforces}>Codeforces ↗</a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
      <section id="Skills">
        <h2>Technical skills</h2>
        <Library />
      </section>
      <section>
        <h2>About me</h2>
        <p>{p.summary}</p>
        <p>{p.education}</p>
        <Content name="Contact" />
        <Resume />
      </section>
    </main>
  );
}
