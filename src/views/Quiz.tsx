import { useEffect, useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { QUESTIONS, inScope, lessonById, scopeTitle } from "../data/content";
import type { Question, QuizRecord } from "../data/content";
import type { NavFn, QuizConfig } from "../types";
import { Rich } from "../components/Rich";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Handout questions keep their printed order of options; the rest are shuffled. */
function withShuffledOptions(q: Question): Question {
  if (q.source === "handout") return q;
  const right = q.options[q.answer];
  const options = shuffle(q.options);
  return { ...q, options, answer: options.indexOf(right) };
}

const build = (cfg: QuizConfig) =>
  shuffle(QUESTIONS.filter(q => inScope(cfg.scope, q.lesson) && (cfg.source === "all" || q.source === cfg.source)))
    .slice(0, cfg.count).map(withShuffledOptions);

export default function Quiz({ cfg, navigate, onFinish }: { cfg: QuizConfig; navigate: NavFn; onFinish: (r: QuizRecord) => void }) {
  const [questions, setQuestions] = useState<Question[]>(() => build(cfg));
  const [answers, setAnswers] = useState<number[]>([]);
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[idx];
  const picked = answers[idx];
  const revealed = picked !== undefined;
  const correct = answers.filter((a, i) => a === questions[i].answer).length;

  const start = (qs: Question[]) => { setQuestions(qs); setAnswers([]); setIdx(0); setDone(false); window.scrollTo(0, 0); };

  const choose = (i: number) => {
    if (revealed || done || i >= q.options.length) return;
    setAnswers(a => [...a, i]);
  };

  const next = () => {
    if (!revealed || done) return;
    if (idx + 1 < questions.length) { setIdx(idx + 1); return; }
    const byLesson: QuizRecord["byLesson"] = {};
    questions.forEach((x, i) => {
      const [c, t] = byLesson[x.lesson] ?? [0, 0];
      byLesson[x.lesson] = [c + (answers[i] === x.answer ? 1 : 0), t + 1];
    });
    setDone(true);
    window.scrollTo(0, 0);
    onFinish({ date: new Date().toISOString(), scope: scopeTitle(cfg.scope), total: questions.length, correct, byLesson });
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (done || document.querySelector(".overlay")) return;
      if (/^[1-4]$/.test(e.key)) choose(Number(e.key) - 1);
      // Enter on a focused button already triggers its own click
      if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement && !e.target.disabled)) next();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  if (done) {
    const wrong = questions.filter((x, i) => answers[i] !== x.answer);
    return (
      <div className="rise mx-auto max-w-3xl">
        <span className="eyebrow">{scopeTitle(cfg.scope)}</span>
        <h1 className="page-title mt-3">{correct} of {questions.length} correct</h1>
        <div className="segbar mt-7">
          {questions.map((x, i) => <span key={x.id} className={`seg ${answers[i] === x.answer ? "ok" : "bad"}`} />)}
        </div>
        <div className="mt-8 flex flex-wrap gap-2.5">
          {wrong.length > 0 && <button className="btn btn-primary" onClick={() => start(shuffle(wrong).map(withShuffledOptions))}>Retry the {wrong.length} you missed <ArrowRight size={15} strokeWidth={1.65} /></button>}
          <button className={`btn ${wrong.length ? "btn-quiet" : "btn-primary"}`} onClick={() => start(build(cfg))}><RotateCcw size={15} strokeWidth={1.65} /> New quiz</button>
          <button className="btn btn-quiet" onClick={() => navigate({ name: "dashboard" })}>Dashboard</button>
        </div>

        <h2 className="section-title mt-12">Your answers</h2>
        <div className="card mt-4 overflow-hidden">
          {questions.map((x, i) => {
            const good = answers[i] === x.answer;
            return (
              <div key={x.id} className="flex gap-4 border-b p-5 last:border-b-0" style={{ borderColor: "var(--divider)" }}>
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full" aria-label={good ? "Correct" : "Wrong"}
                  style={good ? { background: "var(--ok-bg)", color: "var(--ok-text)" } : { background: "var(--bad-bg)", color: "var(--bad-text)" }}>
                  {good ? <Check size={13} strokeWidth={2} /> : <X size={13} strokeWidth={2} />}
                </span>
                <div className="min-w-0 flex-1 text-[13.5px] leading-relaxed">
                  <p className="font-medium" style={{ color: "var(--heading)" }}><Rich text={x.q} /></p>
                  <p className="mt-1.5" style={{ color: "var(--ok-text)" }}>Answer: <Rich text={x.options[x.answer]} /></p>
                  {!good && <p style={{ color: "var(--bad-text)" }}>You chose: <Rich text={x.options[answers[i]]} /></p>}
                  <p className="mt-1.5" style={{ color: "var(--secondary)" }}><Rich text={x.why} /></p>
                  <button className="link mt-2" onClick={() => navigate({ name: "lesson", id: x.lesson })}>Read: {lessonById(x.lesson)?.title}</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const good = picked === q.answer;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[13px]">
        <span style={{ color: "var(--secondary)" }}>{scopeTitle(cfg.scope)} <span className="plate-label ml-1.5">Random order</span></span>
        <span className="mono text-[12px]" style={{ color: "var(--heading)" }}>{idx + 1} / {questions.length}</span>
      </div>
      <div className="segbar mb-7">
        {questions.map((x, i) => <span key={x.id} className={`seg ${i < answers.length ? (answers[i] === x.answer ? "ok" : "bad") : i === idx ? "on" : ""}`} />)}
      </div>

      <div key={q.id} className="rise card p-6 sm:p-9">
        <p className="note">{q.source === "handout" ? `Printed in the handout, page ${q.page}` : lessonById(q.lesson)?.title}</p>
        <h1 className="font-serif mt-3 text-[clamp(21px,2.4vw,28px)] leading-snug tracking-[-0.5px]" style={{ color: "var(--heading)" }}><Rich text={q.q} /></h1>

        <div className="mt-7 space-y-2.5">
          {q.options.map((opt, i) => {
            const cls = !revealed ? "" : i === q.answer ? "correct" : i === picked ? "wrong" : "dim";
            return (
              <button key={opt} className={`option ${cls}`} onClick={() => choose(i)} disabled={revealed}>
                <span className="opt-key">{i + 1}</span>
                <span className="flex-1"><Rich text={opt} /></span>
                {revealed && i === q.answer && <Check size={16} strokeWidth={2} className="mt-0.5 flex-none" />}
                {revealed && i === picked && !good && <X size={16} strokeWidth={2} className="mt-0.5 flex-none" />}
              </button>
            );
          })}
        </div>

        <div aria-live="polite">
          {revealed && (
            <div className="rise mt-5 rounded-[5px] p-4 text-[13.5px] leading-relaxed"
              style={{ background: good ? "var(--ok-bg)" : "var(--bad-bg)", color: good ? "var(--ok-text)" : "var(--bad-text)" }}>
              <strong className="font-semibold">{good ? "Correct." : "Not correct."}</strong> <Rich text={q.why} />{q.source === "notes" && ` (p. ${q.page})`}
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <button className="btn btn-quiet" onClick={() => navigate({ name: "dashboard" })}>Leave quiz</button>
          <button className="btn btn-primary" onClick={next} disabled={!revealed}>
            {idx + 1 === questions.length ? "See results" : "Next"} <ArrowRight size={15} strokeWidth={1.65} />
          </button>
        </div>
      </div>
    </div>
  );
}
