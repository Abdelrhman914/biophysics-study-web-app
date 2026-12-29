import { useState } from "react";
import { Check, Trash2 } from "lucide-react";
import { LESSONS, PALETTES, TERMS } from "../data/content";
import type { DisplayPrefs, StudyRecord } from "../data/content";
import { ReadingControls } from "../components/Reading";
import type { NavFn } from "../types";
import { Modal, PageHeader } from "../components/chrome";

export function ProgressPage({ record, navigate, onClear }: { record: StudyRecord; navigate: NavFn; onClear: () => void }) {
  const [confirming, setConfirming] = useState(false);
  const total = record.quizzes.reduce((s, r) => s + r.total, 0);
  const correct = record.quizzes.reduce((s, r) => s + r.correct, 0);
  const empty = !record.quizzes.length && !record.known.length && !record.read.length;

  const rows = LESSONS.map(l => {
    let c = 0, t = 0;
    for (const r of record.quizzes) { const x = r.byLesson?.[l.id]; if (x) { c += x[0]; t += x[1]; } }
    return { l, c, t };
  });

  return (
    <>
      <PageHeader eyebrow="Record" title="Progress" desc="Your reading, quiz results and known terms. Saved in this browser only." />

      <div className="rise rise-1 card grid grid-cols-2 lg:grid-cols-4">
        {[
          ["Lessons read", `${record.read.length} / ${LESSONS.length}`],
          ["Quizzes finished", String(record.quizzes.length)],
          ["Correct answers", total ? `${correct} / ${total}` : "None yet"],
          ["Terms known", `${record.known.length} / ${TERMS.length}`],
        ].map(([k, v]) => (
          <div key={k} className="p-5 sm:p-6">
            <div className="note">{k}</div>
            <div className="font-serif mt-1 text-[24px]" style={{ color: "var(--heading)" }}>{v}</div>
          </div>
        ))}
      </div>

      <div className="prog-grid rise rise-2 mt-10 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <h2 className="section-title">Quiz results by lesson</h2>
          <div className="card mt-4 overflow-hidden">
            {rows.map(({ l, c, t }) => (
              <button key={l.id} onClick={() => navigate({ name: "lesson", id: l.id })}
                className="lesson-row grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 border-b px-5 py-3.5 text-left last:border-b-0 sm:grid-cols-[1fr_140px_64px]" style={{ borderColor: "var(--divider)" }}>
                <span className="text-[13.5px]" style={{ color: "var(--heading)" }}><span className="mono mr-3 text-[11px]" style={{ color: "var(--label)" }}>{l.num}</span>{l.title}</span>
                <span className="segbar hidden !gap-[3px] sm:flex">
                  {Array.from({ length: 10 }, (_, i) => <span key={i} className={`seg ${t && i < Math.round((c / t) * 10) ? "ok" : ""}`} />)}
                </span>
                <span className="mono text-right text-[12px]" style={{ color: t ? "var(--heading)" : "var(--secondary)" }}>{t ? `${c} / ${t}` : "Not yet"}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-title">Recent quizzes</h2>
          <div className="card mt-4">
            {record.quizzes.length === 0 ? (
              <div className="p-6 text-[13.5px]" style={{ color: "var(--secondary)" }}>
                Finished quizzes will be listed here.
                <div className="mt-4"><button className="btn btn-primary" onClick={() => navigate({ name: "dashboard" })}>Set up a quiz</button></div>
              </div>
            ) : [...record.quizzes].reverse().slice(0, 8).map(r => (
              <div key={r.date} className="flex items-center justify-between gap-4 border-b px-5 py-3.5 last:border-b-0" style={{ borderColor: "var(--divider)" }}>
                <span className="min-w-0">
                  <span className="block truncate text-[13.5px]" style={{ color: "var(--heading)" }}>{r.scope}</span>
                  <span className="note">{new Date(r.date).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</span>
                </span>
                <span className="mono flex-none text-[12px]" style={{ color: "var(--heading)" }}>{r.correct} / {r.total}</span>
              </div>
            ))}
          </div>
          <button className="btn btn-quiet mt-5" disabled={empty} onClick={() => setConfirming(true)}><Trash2 size={14} strokeWidth={1.65} /> Clear progress</button>
        </section>
      </div>

      {confirming && (
        <Modal onClose={() => setConfirming(false)} label="Clear progress">
          <h2 className="panel-title">Clear all progress?</h2>
          <p className="mt-3 text-[14px] leading-relaxed">This removes your quiz results, read lessons and known terms from this browser. You can't undo it.</p>
          <div className="mt-7 flex justify-end gap-2">
            <button className="btn btn-quiet" autoFocus onClick={() => setConfirming(false)}>Keep progress</button>
            <button className="btn" style={{ background: "var(--bad-text)", color: "#fff" }} onClick={() => { onClear(); setConfirming(false); }}>Clear progress</button>
          </div>
        </Modal>
      )}
    </>
  );
}

export function ColorsPage({ theme, setTheme, display, onScale, onBold }: {
  theme: string; setTheme: (t: string) => void; display: DisplayPrefs; onScale: (n: number) => void; onBold: (b: boolean) => void;
}) {
  return (
    <>
      <PageHeader eyebrow="Record" title="Colors" desc="Choose a palette, and set how the reading text is shown. Everything changes at once and is remembered." />
      <div className="rise rise-1 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" role="radiogroup" aria-label="Color palette">
        {PALETTES.map(p => {
          const active = theme === p.id;
          return (
            <button key={p.id} role="radio" aria-checked={active} onClick={() => setTheme(p.id)} className="card cursor-pointer p-5 text-left" style={active ? { borderColor: "var(--btn-bg)" } : undefined}>
              <span className="flex h-12 overflow-hidden rounded-[5px] border" style={{ borderColor: "var(--border)" }}>
                {p.swatches.map(s => <span key={s} className="flex-1" style={{ background: s }} />)}
              </span>
              <span className="mt-4 flex items-center justify-between">
                <span className="font-serif text-[18px]" style={{ color: "var(--heading)" }}>{p.name}</span>
                {active && <span className="note inline-flex items-center gap-1" style={{ color: "var(--ok-text)" }}><Check size={13} strokeWidth={2} /> In use</span>}
              </span>
              <span className="mt-1 block text-[13px]" style={{ color: "var(--secondary)" }}>{p.note}</span>
            </button>
          );
        })}
      </div>

      <section className="rise rise-2 mt-12 max-w-xl">
        <h2 className="section-title">Reading</h2>
        <p className="note mt-1.5">Text size scales the page content, figures and formulas included. These options are also in your profile.</p>
        <div className="card mt-4 p-6">
          <ReadingControls scale={display.scale} onScale={onScale} bold={display.bold} onBold={onBold} />
        </div>
      </section>
    </>
  );
}
