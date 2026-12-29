import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { LESSONS, PARTS, QUESTIONS, TERMS, lessonById } from "../data/content";
import type { StudyRecord } from "../data/content";
import type { NavFn } from "../types";
import { Figure, PageHeader } from "../components/chrome";
import { Rich } from "../components/Rich";

export function LessonList({ navigate, record }: { navigate: NavFn; record: StudyRecord }) {
  return (
    <>
      <PageHeader eyebrow="Contents" title="Lessons" desc="The handout in its original order. Page numbers are the ones printed at the bottom of your pages." />
      {PARTS.map((p, pi) => (
        <section key={p.n} className={`rise ${pi ? "rise-1 mt-12" : ""}`}>
          <h2 className="section-title">Chapter {p.n}: {p.title}</h2>
          <div className="card mt-4 overflow-hidden">
            {LESSONS.filter(l => l.part === p.n).map(l => (
              <button key={l.id} onClick={() => navigate({ name: "lesson", id: l.id })}
                className="lesson-row flex w-full cursor-pointer items-center gap-5 border-b px-5 py-4 text-left last:border-b-0 sm:px-6" style={{ borderColor: "var(--divider)" }}>
                <span className="mono w-6 flex-none text-[12px]" style={{ color: "var(--label)" }}>{l.num}</span>
                <span className="min-w-0 flex-1">
                  <span className="font-serif block text-[18px] leading-snug tracking-[-0.3px]" style={{ color: "var(--heading)" }}>{l.title}</span>
                  <span className="mt-1 block text-[13px] leading-relaxed" style={{ color: "var(--secondary)" }}>{l.short}</span>
                </span>
                <span className="note hidden w-28 flex-none text-right sm:block">
                  {record.read.includes(l.id)
                    ? <span className="inline-flex items-center gap-1" style={{ color: "var(--ok-text)" }}><Check size={13} strokeWidth={2} /> Read</span>
                    : <>pp. {l.pages}</>}
                </span>
                <ArrowRight size={16} strokeWidth={1.65} className="flex-none" style={{ color: "var(--label)" }} />
              </button>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

export function LessonPage({ id, navigate, record, onRead }: {
  id: string; navigate: NavFn; record: StudyRecord; onRead: (id: string, read: boolean) => void;
}) {
  const l = lessonById(id) ?? LESSONS[0];
  const i = LESSONS.indexOf(l);
  const prev = LESSONS[i - 1], next = LESSONS[i + 1];
  const nQ = QUESTIONS.filter(q => q.lesson === l.id).length;
  const nT = TERMS.filter(t => t.lesson === l.id).length;
  const isRead = record.read.includes(l.id);
  let figNo = 1;

  return (
    <>
      <PageHeader eyebrow={`Chapter ${l.part}${l.lecture ? `, ${l.lecture}` : ""}, pages ${l.pages}`} title={l.title} desc={l.short} />

      <div className="lesson-layout grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <article className="rise rise-1 min-w-0">
          <Figure f={l.cover} n={`${l.num}.1`} maxH={440} />
          {l.sections.map(s => (
            <section key={s.h} className="mt-11">
              <h2 className="section-title mb-4 border-b pb-3" style={{ borderColor: "var(--divider)" }}>{s.h}</h2>
              <ul className="points">{s.points.map((p, k) => <li key={k}><Rich text={p} /></li>)}</ul>
              {s.figs && (
                <div className={`mt-6 grid items-start gap-4 ${s.figs.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {s.figs.map(g => <Figure key={g.src} f={g} n={`${l.num}.${++figNo}`} maxH={380} />)}
                </div>
              )}
            </section>
          ))}

          <div className="mt-12 flex flex-wrap gap-2.5 border-t pt-7" style={{ borderColor: "var(--divider)" }}>
            <button className="btn btn-primary" onClick={() => navigate({ name: "quiz", cfg: { scope: l.id, count: nQ, source: "all" } })}>
              Quiz this lesson ({nQ}) <ArrowRight size={15} strokeWidth={1.65} />
            </button>
            <button className="btn btn-quiet" onClick={() => navigate({ name: "flashcards", scope: l.id })}>Flashcards ({nT})</button>
            <button className="btn btn-quiet" aria-pressed={isRead} onClick={() => onRead(l.id, !isRead)}>
              {isRead ? <><Check size={15} strokeWidth={2} /> Read</> : "Mark as read"}
            </button>
          </div>
        </article>

        <aside className="rise rise-2 space-y-5">
          <div className="card px-5 pb-2 pt-5">
            <h2 className="section-title mb-2">Key facts</h2>
            {l.numbers.map(([k, v]) => (
              <div key={k} className="detail-row !items-baseline">
                <span style={{ color: "var(--secondary)" }}><Rich text={k} /></span>
                <span className="text-right font-medium" style={{ color: "var(--heading)" }}><Rich text={v} /></span>
              </div>
            ))}
          </div>
          {l.handwritten && (
            <div className="panel-soft p-5">
              <h2 className="section-title mb-3">Handwritten notes</h2>
              <div className="space-y-3">
                {l.handwritten.map(t => <p key={t} className="font-serif text-[13.5px] italic leading-relaxed" style={{ color: "var(--body)" }}><Rich text={t} /></p>)}
              </div>
            </div>
          )}
          {l.check && <div className="warnbox"><strong className="font-semibold">Check this with your lecturer.</strong> <Rich text={l.check} /></div>}
        </aside>
      </div>

      <nav aria-label="Other lessons" className="mt-12 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <button className="card flex cursor-pointer items-center gap-3 p-5 text-left" onClick={() => navigate({ name: "lesson", id: prev.id })}>
            <ArrowLeft size={16} strokeWidth={1.65} className="flex-none" style={{ color: "var(--label)" }} />
            <span><span className="note block">Previous lesson</span><span className="font-serif text-[16px]" style={{ color: "var(--heading)" }}>{prev.title}</span></span>
          </button>
        ) : <span className="hidden sm:block" />}
        {next && (
          <button className="card flex cursor-pointer items-center justify-end gap-3 p-5 text-right" onClick={() => navigate({ name: "lesson", id: next.id })}>
            <span><span className="note block">Next lesson</span><span className="font-serif text-[16px]" style={{ color: "var(--heading)" }}>{next.title}</span></span>
            <ArrowRight size={16} strokeWidth={1.65} className="flex-none" style={{ color: "var(--label)" }} />
          </button>
        )}
      </nav>
    </>
  );
}
