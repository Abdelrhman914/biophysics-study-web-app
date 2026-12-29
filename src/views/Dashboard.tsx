import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { LESSONS, PARTS, QUESTIONS, TERMS, inScope, lessonById } from "../data/content";
import type { StudyRecord } from "../data/content";
import type { NavFn, QuizConfig } from "../types";
import { Figure, PageHeader } from "../components/chrome";

const MIN = 3, MAX = 30;

export default function Dashboard({ navigate, record }: { navigate: NavFn; record: StudyRecord }) {
  const [cfg, setCfg] = useState<QuizConfig>({ scope: "all", count: 10, source: "all" });
  const set = (patch: Partial<QuizConfig>) => setCfg(c => ({ ...c, ...patch }));

  const scoped = QUESTIONS.filter(q => inScope(cfg.scope, q.lesson));
  const pool = scoped.filter(q => cfg.source === "all" || q.source === cfg.source);
  const max = Math.min(MAX, pool.length);
  const min = Math.min(MIN, max);
  const count = Math.max(min, Math.min(cfg.count, max));
  const cover = (lessonById(cfg.scope) ?? LESSONS.find(l => inScope(cfg.scope, l.id)) ?? LESSONS[0]);

  const total = record.quizzes.reduce((s, r) => s + r.total, 0);
  const correct = record.quizzes.reduce((s, r) => s + r.correct, 0);
  const next = LESSONS.find(l => !record.read.includes(l.id));

  return (
    <>
      <PageHeader eyebrow="Your lecture handout" title="Study biophysics"
        desc={`${LESSONS.length} lessons, ${QUESTIONS.length} quiz questions and ${TERMS.length} key terms, all taken from your biophysics PDF.`} />

      <section className="rise rise-1 card grid overflow-hidden dash-split lg:grid-cols-[1.3fr_1fr]">
        <div className="dotgrid relative flex items-center justify-center border-b p-6 pt-14 sm:p-14 lg:border-b-0 lg:border-r" style={{ borderColor: "var(--divider)" }}>
          <span className="plate-label absolute left-6 top-5">Plate {cover.num}</span>
          <Figure f={cover.cover} n={cover.num} className="w-full max-w-[460px]" maxH={430} />
        </div>

        <div className="flex flex-col p-6 sm:p-9">
          <h2 className="panel-title">Start a quiz</h2>
          <p className="mt-2 text-[13px]" style={{ color: "var(--secondary)" }}>Each answer is marked at once, with the page it comes from.</p>

          <label className="mb-2 mt-7 block text-[12px] font-medium" htmlFor="scope" style={{ color: "var(--heading)" }}>What to study</label>
          <select id="scope" className="select" value={cfg.scope} onChange={e => set({ scope: e.target.value, source: "all" })}>
            <option value="all">Whole handout</option>
            {PARTS.map(p => (
              <optgroup key={p.n} label={`Chapter ${p.n}: ${p.title}`}>
                <option value={`part-${p.n}`}>All of chapter {p.n}</option>
                {LESSONS.filter(l => l.part === p.n).map(l => <option key={l.id} value={l.id}>{l.num} {l.title}</option>)}
              </optgroup>
            ))}
          </select>

          <label className="mb-2 mt-5 block text-[12px] font-medium" htmlFor="source" style={{ color: "var(--heading)" }}>Questions from</label>
          <select id="source" className="select" value={cfg.source} onChange={e => set({ source: e.target.value as QuizConfig["source"] })}>
            <option value="all">Both sources</option>
            <option value="handout" disabled={!scoped.some(q => q.source === "handout")}>Printed in the handout</option>
            <option value="notes">Written from the handout's text</option>
          </select>

          <div className="mt-6">
            <div className="detail-row">
              <span style={{ color: "var(--secondary)" }}>Number of questions</span>
              <div className="stepper">
                <button onClick={() => set({ count: count - 1 })} disabled={count <= min} aria-label="Fewer questions"><Minus size={14} strokeWidth={1.65} /></button>
                <div className="stepper-val" aria-live="polite">{count}</div>
                <button onClick={() => set({ count: count + 1 })} disabled={count >= max} aria-label="More questions"><Plus size={14} strokeWidth={1.65} /></button>
              </div>
            </div>
            <div className="detail-row"><span style={{ color: "var(--secondary)" }}>Available questions</span><span className="mono text-[12px]" style={{ color: "var(--heading)" }}>{pool.length}</span></div>
            <div className="detail-row"><span style={{ color: "var(--secondary)" }}>Printed in the handout</span><span className="mono text-[12px]" style={{ color: "var(--heading)" }}>{pool.filter(q => q.source === "handout").length}</span></div>
          </div>

          <button className="btn btn-primary mt-7 w-full" onClick={() => navigate({ name: "quiz", cfg: { ...cfg, count } })}>
            Start quiz <ArrowRight size={16} strokeWidth={1.65} />
          </button>
        </div>
      </section>

      <section className="rise rise-2 mt-14">
        <h2 className="section-title">How it works</h2>
        <div className="mt-5 grid border-t md:grid-cols-3" style={{ borderColor: "var(--divider)" }}>
          {[
            ["01", "Read a lesson", "The handout's text, figures and your handwritten notes, in order."],
            ["02", "Take a quiz", "Answer questions on one lesson, one chapter or the whole handout."],
            ["03", "Review the terms", "Turn the flashcards and mark the ones you know."],
          ].map(([n, t, d]) => (
            <div key={n} className="flex gap-4 py-5 pr-8">
              <span className="mono text-[12px] leading-[22px]" style={{ color: "var(--label)" }}>{n}</span>
              <div>
                <h3 className="text-[14px] font-semibold leading-[22px]" style={{ color: "var(--heading)" }}>{t}</h3>
                <p className="mt-1 text-[13px] leading-relaxed" style={{ color: "var(--secondary)" }}>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rise rise-3 panel-soft mt-8 flex flex-wrap items-center gap-x-12 gap-y-5 p-6">
        {[
          ["Lessons read", `${record.read.length} / ${LESSONS.length}`],
          ["Questions answered", String(total)],
          ["Correct", total ? `${Math.round((correct / total) * 100)}%` : "None yet"],
          ["Terms known", `${record.known.length} / ${TERMS.length}`],
        ].map(([l, v]) => (
          <div key={l}>
            <div className="note">{l}</div>
            <div className="font-serif mt-0.5 text-[22px]" style={{ color: "var(--heading)" }}>{v}</div>
          </div>
        ))}
        <button className="btn btn-quiet sm:ml-auto" onClick={() => navigate(next ? { name: "lesson", id: next.id } : { name: "progress" })}>
          {next ? `Read lesson ${next.num}` : "See your progress"} <ArrowRight size={15} strokeWidth={1.65} />
        </button>
      </section>
    </>
  );
}
