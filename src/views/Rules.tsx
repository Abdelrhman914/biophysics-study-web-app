import { useState } from "react";
import { CONVERSIONS, RULE_GROUPS } from "../data/rules";
import { lessonById } from "../data/content";
import type { NavFn } from "../types";
import { PageHeader } from "../components/chrome";
import { Rich } from "../components/Rich";

const COUNT = RULE_GROUPS.reduce((n, g) => n + g.rules.length, 0);

export default function Rules({ navigate }: { navigate: NavFn }) {
  const [group, setGroup] = useState("all");
  const tabs = [["all", `All (${COUNT})`], ...RULE_GROUPS.map(g => [g.id, g.title]), ["units", "Unit conversions"]];
  const show = (id: string) => group === "all" || group === id;

  return (
    <>
      <PageHeader eyebrow="Study" title="Rules"
        desc="Every law and formula from your lecture handout, practical tutorial, revision slides and question sheet, in one place." />

      <div className="rise rise-1 tabs mb-9" role="group" aria-label="Filter rules">
        {tabs.map(([id, label]) => (
          <button key={id} className={`tab ${group === id ? "on" : ""}`} aria-pressed={group === id} onClick={() => setGroup(id)}>{label}</button>
        ))}
      </div>

      {RULE_GROUPS.filter(g => show(g.id)).map(g => (
        <section key={g.id} className="rise mb-12">
          <h2 className="section-title">{g.title}</h2>
          <div className="card mt-4">
            {g.rules.map(r => (
              <article key={r.name} className="split-2 grid gap-x-8 gap-y-3 border-b px-5 py-5 last:border-b-0 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" style={{ borderColor: "var(--divider)" }}>
                <div className="min-w-0">
                  <h3 className="text-[13px] font-semibold" style={{ color: "var(--heading)" }}>{r.name}</h3>
                  <div className="formula eqline rule-eq mt-1.5"><Rich text={r.eq} /></div>
                  {r.also && (
                    <div className="eqline mt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
                      <span className="note">Also</span>
                      {r.also.map(a => <span key={a} className="font-serif text-[15px]" style={{ color: "var(--body)" }}><Rich text={a} /></span>)}
                    </div>
                  )}
                  {r.note && <p className="mt-2.5 max-w-[60ch] text-[13px] leading-relaxed" style={{ color: "var(--secondary)" }}><Rich text={r.note} /></p>}
                </div>
                <div className="min-w-0">
                  <dl>
                    {r.symbols.map(([k, v]) => (
                      <div key={k} className="flex gap-3 py-0.5 text-[13px]">
                        <dt className="font-serif w-[92px] flex-none text-[14px]" style={{ color: "var(--heading)" }}><Rich text={k} /></dt>
                        <dd className="min-w-0 flex-1"><Rich text={v} /></dd>
                      </div>
                    ))}
                  </dl>
                  <p className="note mt-3">{r.source}</p>
                  <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
                    {r.problem && <button className="link" onClick={() => navigate({ name: "important", tab: "problems", focus: r.problem })}>Worked problem</button>}
                    {r.lesson && <button className="link" onClick={() => navigate({ name: "lesson", id: r.lesson! })}>Lesson: {lessonById(r.lesson)?.title}</button>}
                    {r.lab && !r.lesson && <button className="link" onClick={() => navigate({ name: "tutorials", focus: r.lab })}>Read in the tutorial</button>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {show("units") && (
        <section className="rise">
          <h2 className="section-title">Unit conversions</h2>
          <p className="note mt-1">Practical tutorial p. 64</p>
          <div className="unit-grid card mt-4 grid overflow-hidden sm:grid-cols-2 xl:grid-cols-3">
            {CONVERSIONS.map(([k, v]) => (
              <div key={k} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-r px-5 py-3 text-[13px]" style={{ borderColor: "var(--divider)", marginRight: -1, marginBottom: -1 }}>
                <span>{k}</span><span className="text-[15px]" style={{ color: "var(--heading)" }}><Rich text={v} /></span>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
