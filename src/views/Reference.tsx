import { useState } from "react";
import { Search } from "lucide-react";
import { LESSONS, TERMS, lessonById } from "../data/content";
import type { NavFn } from "../types";
import { PageHeader } from "../components/chrome";
import { Rich, plain } from "../components/Rich";

export function Glossary({ navigate }: { navigate: NavFn }) {
  const [q, setQ] = useState("");
  const [lesson, setLesson] = useState("all");
  const needle = q.trim().toLowerCase();
  const rows = TERMS
    .filter(t => (lesson === "all" || t.lesson === lesson) && (!needle || `${t.term} ${t.def} ${plain(t.term)} ${plain(t.def)}`.toLowerCase().includes(needle)))
    .sort((a, b) => plain(a.term).localeCompare(plain(b.term)));

  return (
    <>
      <PageHeader eyebrow="Study" title="Glossary" desc="Every key term in the handout, in alphabetical order." />
      <div className="rise rise-1 mb-5 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search size={15} strokeWidth={1.65} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--secondary)" }} />
          <input className="input !pl-9" type="search" placeholder="Search terms, e.g. Nernst" aria-label="Search terms" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <select className="select !w-auto max-w-full" value={lesson} onChange={e => setLesson(e.target.value)} aria-label="Filter by lesson">
          <option value="all">All lessons</option>
          {LESSONS.map(l => <option key={l.id} value={l.id}>{l.num} {l.title}</option>)}
        </select>
        <span className="note w-16 text-right" aria-live="polite">{rows.length} {rows.length === 1 ? "term" : "terms"}</span>
      </div>
      {rows.length === 0 ? (
        <div className="panel-soft p-8 text-center text-[14px]">
          No term matches “{q}”.
          <div className="mt-4"><button className="btn btn-quiet" onClick={() => { setQ(""); setLesson("all"); }}>Clear search</button></div>
        </div>
      ) : (
        <dl className="rise rise-2 card">
          {rows.map(t => (
            <div key={t.id} className="gloss-row grid gap-1.5 border-b px-5 py-4 last:border-b-0 sm:grid-cols-[230px_1fr_auto] sm:gap-6 sm:px-6" style={{ borderColor: "var(--divider)" }}>
              <dt className="font-serif text-[16px]" style={{ color: "var(--heading)" }}><Rich text={t.term} /></dt>
              <dd className="text-[13.5px] leading-relaxed"><Rich text={t.def} /></dd>
              <dd><button className="link" onClick={() => navigate({ name: "lesson", id: t.lesson })} aria-label={`Open lesson: ${lessonById(t.lesson)?.title}`}>p. {t.page}</button></dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}
