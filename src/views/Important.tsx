import { useEffect, useState } from "react";
import { ChevronDown, Eye, EyeOff, FileText, X } from "lucide-react";
import { PRACTICAL_QS, REV_PROBLEMS, SLIDE_QS } from "../data/revision";
import type { RevImage, RevPart, RevProblem, RevQ } from "../data/revision";
import { PROBLEMS, WRITTEN, fig, lessonById } from "../data/content";
import type { NavFn } from "../types";
import { Figure, Modal, PageHeader, Reveal } from "../components/chrome";
import { Rich } from "../components/Rich";

type Tab = "problems" | "questions" | "mcq" | "lecture";
const TABS: [Tab, string][] = [
  ["problems", `Problems & solutions (${REV_PROBLEMS.length})`],
  ["questions", `Slide questions (${SLIDE_QS.length})`],
  ["mcq", `Practical MCQs (${PRACTICAL_QS.length})`],
  ["lecture", `From the lecture (${PROBLEMS.length + WRITTEN.length})`],
];

interface ViewerState { src: string; title: string }

export default function Important({ tab: initial = "problems", focus, navigate }: { tab?: Tab; focus?: string; navigate: NavFn }) {
  const [tab, setTab] = useState<Tab>(initial);
  const [viewer, setViewer] = useState<ViewerState | null>(null);

  return (
    <>
      <PageHeader eyebrow="Practice" title="Important revision prob & question"
        desc="Your revision problems with their images, complete step-by-step solutions, and solving notes from the question sheet — plus the slide questions, practical MCQs, and lecture problems." />
      <div className="rise rise-1 tabs mb-8" role="tablist" aria-label="Source">
        {TABS.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={`tab ${tab === id ? "on" : ""}`} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      <div key={tab} role="tabpanel">
        {tab === "problems" && <ProblemsView focus={focus} navigate={navigate} onView={setViewer} />}
        {tab === "questions" && <QuestionsView onView={setViewer} />}
        {tab === "mcq" && <McqView />}
        {tab === "lecture" && <LectureView />}
      </div>

      {viewer && (
        <Modal wide onClose={() => setViewer(null)} label={viewer.title}>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="section-title">{viewer.title}</h2>
            <button className="btn btn-quiet !w-[39px] !p-0" autoFocus onClick={() => setViewer(null)} aria-label="Close"><X size={16} strokeWidth={1.65} /></button>
          </div>
          <img src={fig(viewer.src)} alt={viewer.title} className="w-full rounded-[5px] border bg-white" style={{ borderColor: "var(--border)" }} />
        </Modal>
      )}
    </>
  );
}

/* ---------------- inline figure card for revision images ---------------- */
function RevFigure({ img, onView }: { img: RevImage; onView: (v: ViewerState) => void }) {
  return (
    <figure className="fig-frame self-start">
      <button type="button" onClick={() => onView({ src: img.src, title: `Fig. ${img.figNo} — ${img.caption}` })}
        className="fig-inner block w-full cursor-pointer" title="Click to enlarge" aria-label={`Enlarge ${img.caption}`}>
        <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
        <img src={fig(img.src)} alt={img.caption} style={{ maxHeight: 320 }} />
      </button>
      <figcaption className="mt-2 border-t px-1 pb-0.5 pt-2.5" style={{ borderColor: "var(--divider)" }}>
        <div className="flex items-baseline justify-between gap-2">
          <span className="plate-label">Fig. {img.figNo} | {img.source}</span>
        </div>
        <p className="note mt-1">{img.caption}</p>
      </figcaption>
    </figure>
  );
}

/* ---------------- problems & solutions (slides + question sheet combined) ---------------- */
function ProblemsView({ focus, navigate, onView }: { focus?: string; navigate: NavFn; onView: (v: ViewerState) => void }) {
  const [practiceMode, setPracticeMode] = useState(false);

  useEffect(() => {
    if (focus) document.getElementById(`type-${focus}`)?.scrollIntoView({ block: "start" });
  }, [focus]);

  return (
    <div className="space-y-8">
      <div className="rise flex flex-wrap items-center justify-between gap-3">
        <p className="note max-w-2xl">
          All five revision problems from <span className="font-medium" style={{ color: "var(--heading)" }}>biophysics_revision_slides</span>, shown with their images and solved step by step using the notes and method from <span className="font-medium" style={{ color: "var(--heading)" }}>question biophysics rev</span>. Click any image to view it larger.
        </p>
        <button type="button" className="btn btn-quiet btn-sm" aria-pressed={practiceMode} onClick={() => setPracticeMode(m => !m)}>
          {practiceMode ? <><Eye size={14} strokeWidth={1.65} /> Show all solutions</> : <><EyeOff size={14} strokeWidth={1.65} /> Hide solutions to practise</>}
        </button>
      </div>

      {REV_PROBLEMS.map(p => (
        <ProblemCard key={p.id} p={p} practiceMode={practiceMode} navigate={navigate} onView={onView} />
      ))}
    </div>
  );
}

function ProblemCard({ p, practiceMode, navigate, onView }: {
  p: RevProblem; practiceMode: boolean; navigate: NavFn; onView: (v: ViewerState) => void;
}) {
  return (
    <article id={`type-${p.id}`} className="rise anchor card overflow-hidden">
      <div className="split-2 grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)]">
        {/* left: problem statement, rule, images, given */}
        <div className="dotgrid flex min-w-0 flex-col border-b p-5 sm:p-7 lg:border-b-0 lg:border-r" style={{ borderColor: "var(--divider)" }}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="plate-label">Type {String(p.n).padStart(2, "0")}</span>
            <span className="mono text-[10.5px]" style={{ color: "var(--secondary)" }}>{p.where}</span>
          </div>
          <h2 className="panel-title mt-2" style={{ fontSize: 27 }}>{p.title}</h2>
          <div className="formula eqline mt-3"><Rich text={p.rule} /></div>
          <p className="mt-4 max-w-[64ch] text-[14px] leading-relaxed" style={{ color: "var(--heading)" }}><Rich text={p.question} /></p>

          <div className={`mt-5 grid items-start gap-4 ${p.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {p.images.map(img => <RevFigure key={img.src} img={img} onView={onView} />)}
          </div>

          <h3 className="mt-6 text-[12px] font-semibold uppercase tracking-[1px]" style={{ color: "var(--label)" }}>Given</h3>
          <ul className="points mt-2.5 !gap-1.5">{p.given.map(g => <li key={g}><Rich text={g} /></li>)}</ul>
        </div>

        {/* right: step-by-step solutions, notes & way of solving, originals */}
        <div className="flex min-w-0 flex-col bg-white" style={{ background: "var(--card-bg)" }}>
          <div className="border-b px-5 py-4 sm:px-7" style={{ borderColor: "var(--divider)" }}>
            <span className="plate-label">Step-by-step solution</span>
          </div>

          <div className="divide-y" style={{ borderColor: "var(--divider)" }}>
            {p.parts.map(part => (
              <SolutionPart key={`${part.label}-${practiceMode}`} part={part} hiddenByDefault={practiceMode} />
            ))}
          </div>

          <div className="mt-auto space-y-4 border-t p-5 sm:p-7" style={{ borderColor: "var(--divider)" }}>
            <div className="panel-soft p-4 sm:p-5">
              <h3 className="plate-label">Notes &amp; way of solving (question biophysics rev)</h3>
              <ul className="points mt-3 !gap-2">
                {p.notes.map(n => <li key={n}><Rich text={n} /></li>)}
              </ul>
            </div>

            {p.check && (
              <div className="warnbox">
                <strong className="font-semibold">Check this.</strong> <Rich text={p.check} />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {p.originals.map(orig => (
                <button key={orig.src} type="button" className="btn btn-quiet btn-sm"
                  onClick={() => onView({ src: orig.src, title: orig.title })}>
                  <FileText size={14} strokeWidth={1.65} /> {orig.label}
                </button>
              ))}
              <button type="button" className="link ml-1" onClick={() => navigate({ name: "lesson", id: p.lesson })}>
                Lesson: {lessonById(p.lesson)?.title}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function SolutionPart({ part, hiddenByDefault }: { part: RevPart; hiddenByDefault: boolean }) {
  const [open, setOpen] = useState(!hiddenByDefault);
  return (
    <div style={{ borderColor: "var(--divider)" }}>
      <button type="button" className="lesson-row flex w-full cursor-pointer items-start gap-3 px-5 py-4 text-left sm:px-7"
        aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className="mono flex-none pt-0.5 text-[11px]" style={{ color: "var(--label)" }}>{part.label}</span>
        <span className="flex-1 text-[14px] font-medium leading-relaxed" style={{ color: "var(--heading)" }}><Rich text={part.ask} /></span>
        <ChevronDown size={16} strokeWidth={1.65} className="mt-0.5 flex-none"
          style={{ color: "var(--label)", transform: open ? "rotate(180deg)" : undefined, transition: "transform .16s" }} />
      </button>
      {open && (
        <div className="rise px-5 pb-5 sm:px-7">
          <div className="space-y-1.5 rounded-[7px] border p-4" style={{ background: "var(--panel-1)", borderColor: "var(--divider)" }}>
            {part.steps.map(s => <div key={s} className="eqline text-[14.5px]" style={{ color: "var(--body)" }}><Rich text={s} /></div>)}
            <div className="formula eqline mt-2.5 rounded-[5px] px-4 py-3 text-[18px]!" style={{ background: "var(--ok-bg)", color: "var(--ok-text)" }}>
              <Rich text={part.answer} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- revision questions (slides 7-11) ---------------- */
function QuestionsView({ onView }: { onView: (v: ViewerState) => void }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="rise">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="section-title">Revision questions (slides 7–11)</h2>
          <p className="note mt-1">
            True or false and multiple choice from <span className="font-medium" style={{ color: "var(--heading)" }}>biophysics_revision_slides</span>. Answers match the markings on each slide, with explanations from your handout.
          </p>
        </div>
        <button type="button" className="btn btn-quiet btn-sm" onClick={() => setShowAll(s => !s)}>
          {showAll ? <><EyeOff size={14} strokeWidth={1.65} /> Hide all answers</> : <><Eye size={14} strokeWidth={1.65} /> Show all answers</>}
        </button>
      </div>
      <div className="card mt-4 overflow-hidden">
        {SLIDE_QS.map(q => <McqCard key={`${q.id}-${showAll}`} q={q} defaultOpen={showAll} onView={onView} />)}
      </div>
    </section>
  );
}

/* ---------------- revision MCQs (practical) ---------------- */
function McqView() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="rise">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="section-title">Practical revision MCQs</h2>
          <p className="note mt-1">
            22 multiple-choice questions from “practical rev (2026)”. The model answer shown for each is the option highlighted in yellow in “practical rev. Model Answer (2026)”.
          </p>
        </div>
        <button type="button" className="btn btn-quiet btn-sm" onClick={() => setShowAll(s => !s)}>
          {showAll ? <><EyeOff size={14} strokeWidth={1.65} /> Hide all answers</> : <><Eye size={14} strokeWidth={1.65} /> Show all answers</>}
        </button>
      </div>
      <div className="card mt-4 overflow-hidden">
        {PRACTICAL_QS.map(q => <McqCard key={`${q.id}-${showAll}`} q={q} defaultOpen={showAll} />)}
      </div>
    </section>
  );
}

function McqCard({ q, defaultOpen = false, onView }: { q: RevQ; defaultOpen?: boolean; onView?: (v: ViewerState) => void }) {
  const [open, setOpen] = useState(defaultOpen);
  const ans = q.options[q.answer];
  return (
    <article className="border-b px-5 py-5 last:border-b-0 sm:px-6" style={{ borderColor: "var(--divider)" }}>
      <div className="flex gap-4">
        <span className="mono w-11 flex-none pt-1 text-[11px]" style={{ color: "var(--label)" }}>{q.label}</span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] leading-relaxed" style={{ color: "var(--heading)" }}><Rich text={q.q} /></p>
          <ul className="mcq-opts mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {q.options.map((o, i) => (
              <li key={i} className="rounded-[4px] px-2 py-1 text-[13px] leading-relaxed"
                style={open && i === q.answer ? { background: "var(--ok-bg)", color: "var(--ok-text)", fontWeight: 500 } : { color: "var(--body)" }}>
                <Rich text={o} />
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <button type="button" className="link" aria-expanded={open} onClick={() => setOpen(o => !o)}>
              {open ? "Hide model answer" : "Show model answer"}
            </button>
            {q.slide && onView && (
              <button type="button" className="link" onClick={() => onView({ src: `rev_s${String(q.slide).padStart(2, "0")}`, title: `Revision slides — Slide ${q.slide}` })}>
                View slide {q.slide}
              </button>
            )}
          </div>
          {open && (
            <div className="rise mt-3 rounded-[5px] p-4" style={{ background: "var(--ok-bg)" }}>
              <p className="text-[13px] font-semibold" style={{ color: "var(--ok-text)" }}>Model answer: <Rich text={ans} /></p>
              <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "var(--heading)" }}><Rich text={q.why} /></p>
              <p className="note mt-2">{q.where}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/* ---------------- lecture handout ---------------- */
function LectureView() {
  return (
    <>
      <section className="rise">
        <h2 className="section-title">Calculation problems</h2>
        <div className="card mt-4 overflow-hidden">
          {PROBLEMS.map(p => (
            <Reveal key={p.q} q={<Rich text={p.q} />} meta={`p. ${p.page}`}>
              <div className="panel-soft p-5">
                {p.steps.map(s => <div key={s} className="eqline text-[15px]"><Rich text={s} /></div>)}
                <div className="formula eqline mt-2"><Rich text={p.answer} /></div>
                {!p.solvedInHandout && <p className="note mt-3">The handout leaves this one unsolved. This answer was worked out with the handout's own formula.</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="rise rise-1 mt-12">
        <h2 className="section-title">Written questions</h2>
        <div className="card mt-4 overflow-hidden">
          {WRITTEN.map(w => (
            <Reveal key={w.q} q={<Rich text={w.q} />} meta={`p. ${w.page}`}>
              <p className="max-w-[74ch] text-[14px] leading-relaxed"><Rich text={w.a} /></p>
              {w.img && <Figure f={w.img} n="07.1" className="mt-5 max-w-[360px]" />}
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
