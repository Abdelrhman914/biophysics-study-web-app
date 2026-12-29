import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LAB } from "../data/important";
import type { LabSection } from "../data/important";
import { Figure, PageHeader } from "../components/chrome";
import { Rich } from "../components/Rich";

export default function Tutorials({ focus }: { focus?: string }) {
  return (
    <>
      <PageHeader eyebrow="Study" title="Tutorials"
        desc="Your practical tutorial, section by section: units and graphs, the oscilloscope, Ohm's law, the radiation lab and viscosity." />
      <Tutorial focus={focus} />
    </>
  );
}

/* ---------------- practical tutorial ---------------- */
function Tutorial({ focus }: { focus?: string }) {
  const [id, setId] = useState(LAB.some(s => s.id === focus) ? focus! : LAB[0].id);
  const i = LAB.findIndex(s => s.id === id);
  const go = (n: number) => { setId(LAB[n].id); document.getElementById("lab-top")?.scrollIntoView({ block: "start" }); };

  return (
    <div id="lab-top" className="anchor tut-layout grid items-start gap-x-10 gap-y-8 lg:grid-cols-[250px_minmax(0,1fr)]">
      <nav aria-label="Tutorial sections" className="card tut-nav overflow-hidden">
        {LAB.map(s => (
          <button key={s.id} onClick={() => setId(s.id)} aria-current={s.id === id ? "true" : undefined}
            className={`block w-full cursor-pointer border-b px-4 py-3 text-left last:border-b-0 ${s.id === id ? "" : "lesson-row"}`}
            style={{ borderColor: "var(--divider)", background: s.id === id ? "var(--sel-bg)" : undefined, color: s.id === id ? "var(--sel-text)" : "var(--heading)" }}>
            <span className="note block" style={s.id === id ? { color: "var(--sel-text)" } : undefined}>{s.label}</span>
            <span className="text-[13px] font-medium">{s.title}</span>
          </button>
        ))}
      </nav>

      <div className="min-w-0">
        <Section key={id} s={LAB[i]} />
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t pt-6" style={{ borderColor: "var(--divider)" }}>
          <button className="btn btn-quiet" disabled={i === 0} onClick={() => go(i - 1)}><ArrowLeft size={15} strokeWidth={1.65} /> Previous</button>
          <button className="btn btn-primary" disabled={i === LAB.length - 1} onClick={() => go(i + 1)}>Next section <ArrowRight size={15} strokeWidth={1.65} /></button>
        </div>
      </div>
    </div>
  );
}

function Section({ s }: { s: LabSection }) {
  let figNo = 0;
  return (
    <div className="rise">
      <h2 className="panel-title">{s.title}</h2>
      <p className="note mt-1.5">{s.label}, pages {s.pages}</p>
      {s.blocks.map(b => (
        <section key={b.h} className="mt-10">
          <h3 className="section-title mb-4 border-b pb-3" style={{ borderColor: "var(--divider)" }}>{b.h}</h3>
          {b.points && <ul className="points">{b.points.map(p => <li key={p}><Rich text={p} /></li>)}</ul>}
          {b.table && (
            <div className={`tbl-wrap card max-w-xl overflow-x-auto ${b.points ? "mt-5" : ""}`}>
              <table className="tbl">
                <thead><tr>{b.table.head.map(h => <th key={h}><Rich text={h} /></th>)}</tr></thead>
                <tbody>{b.table.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j} data-label={(b.table!.head[j] ?? "").replace(/`/g, "")}><Rich text={c} /></td>)}</tr>)}</tbody>
              </table>
            </div>
          )}
          {b.figs && (
            <div className="mt-6 grid max-w-3xl gap-4">
              {b.figs.map(g => <Figure key={g.src} f={g} n={`${s.pages.split("–")[0]}.${++figNo}`} maxH={380} />)}
            </div>
          )}
          {b.check && <div className="warnbox mt-5 max-w-3xl"><strong className="font-semibold">Check this.</strong> <Rich text={b.check} /></div>}
        </section>
      ))}
    </div>
  );
}
