import { useEffect, useState } from "react";
import { Check, RotateCcw, Shuffle } from "lucide-react";
import { LESSONS, PARTS, TERMS, inScope, lessonById } from "../data/content";
import type { Term } from "../data/content";
import { PageHeader } from "../components/chrome";
import { Rich, plain } from "../components/Rich";

function randomize<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const inScopeTerms = (scope: string) => TERMS.filter(t => inScope(scope, t.lesson));
const unknownTerms = (scope: string, known: string[]) => inScopeTerms(scope).filter(t => !known.includes(t.id));

export default function Flashcards({ initialScope = "all", known, onMark }: {
  initialScope?: string; known: string[]; onMark: (id: string, isKnown: boolean) => void;
}) {
  const [scope, setScope] = useState(initialScope);
  // The round holds only the cards you have not marked as known, in random order.
  const [deck, setDeck] = useState<Term[]>(() => randomize(unknownTerms(initialScope, known)));
  const [flipped, setFlipped] = useState(false);

  const card = deck[0];
  const all = inScopeTerms(scope);
  const learned = all.filter(t => known.includes(t.id)).length;

  // Release the clicked button, so Space turns the next card
  const release = () => (document.activeElement as HTMLElement | null)?.blur();

  const startScope = (s: string) => { setScope(s); setDeck(randomize(unknownTerms(s, known))); setFlipped(false); };
  const shuffleRemaining = () => { setDeck(d => randomize(d)); setFlipped(false); release(); };
  const startOver = () => { setDeck(randomize(inScopeTerms(scope))); setFlipped(false); release(); };
  const rotate = () => {
    setDeck(d => (d.length > 1 ? [...d.slice(1), d[0]] : d)); // the same card returns at the back
    setFlipped(false);
    release();
  };
  const knowIt = () => {
    if (!card) return;
    onMark(card.id, true);
    setDeck(d => d.slice(1)); // it leaves the round and is not asked again
    setFlipped(false);
    release();
  };
  const stillLearning = () => {
    if (!card) return;
    // a card shown again after "start over" goes back to learning
    if (known.includes(card.id)) onMark(card.id, false);
    rotate();
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (document.querySelector(".overlay, .menu-pop") || ["SELECT", "INPUT", "TEXTAREA"].includes(el.tagName)) return;
      if (e.key === " " && el.tagName !== "BUTTON") { e.preventDefault(); setFlipped(x => !x); }
      if (e.key === "ArrowRight") stillLearning();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  return (
    <>
      <PageHeader eyebrow="Practice" title="Flashcards" desc={`${TERMS.length} key terms from the handout. Cards come in random order, and a card you know leaves the round.`} />

      <div className="rise rise-1 max-w-3xl">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <select className="select !w-auto max-w-full flex-1" value={scope} onChange={e => startScope(e.target.value)} aria-label="Choose terms">
            <option value="all">Whole handout</option>
            {PARTS.map(p => (
              <optgroup key={p.n} label={`Chapter ${p.n}: ${p.title}`}>
                <option value={`part-${p.n}`}>All of chapter {p.n}</option>
                {LESSONS.filter(l => l.part === p.n).map(l => <option key={l.id} value={l.id}>{l.num} {l.title}</option>)}
              </optgroup>
            ))}
          </select>
          <button className="btn btn-quiet" onClick={shuffleRemaining} disabled={deck.length < 2}><Shuffle size={14} strokeWidth={1.65} /> Shuffle remaining</button>
        </div>

        {!card ? (
          <div className="panel-soft p-8 text-center">
            <p className="font-serif text-[24px] leading-snug" style={{ color: "var(--heading)" }}>
              Every card in this selection is marked known.
            </p>
            <p className="note mt-2">{learned} of {all.length} cards known{learned === all.length ? "" : " so far"}.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <button className="btn btn-quiet" onClick={startOver}><RotateCcw size={15} strokeWidth={1.65} /> Start over with all {all.length} cards</button>
            </div>
            <p className="note mt-4">Starting over shuffles every card of this selection into the round again, including the ones you know. Marking a card “Still learning” takes it out of known again.</p>
          </div>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="note">{deck.length} {deck.length === 1 ? "card" : "cards"} left to decide</span>
              <span className="mono text-[11px]" style={{ color: "var(--secondary)" }}>{learned} / {all.length} known</span>
            </div>

            <button key={card.id} className="flip-card block h-[320px] w-full cursor-pointer select-none" onClick={() => setFlipped(x => !x)}
              aria-label={flipped ? plain(`${card.term}: ${card.def}`) : plain(`${card.term}. Turn the card to see the definition.`)}>
              <span className={`flip-inner block ${flipped ? "flipped" : ""}`}>
                <span className="flip-face card items-center justify-center p-8 text-center" aria-hidden={flipped}>
                  <span className="card-term font-serif text-[clamp(28px,4vw,42px)] leading-tight tracking-[-1px]" style={{ color: "var(--heading)" }}><Rich text={card.term} /></span>
                  {known.includes(card.id) && <span className="note mt-4 inline-flex items-center gap-1.5" style={{ color: "var(--ok-text)" }}><Check size={13} strokeWidth={2} /> You know this</span>}
                  <span className="note absolute bottom-6">Click or press Space to turn</span>
                </span>
                <span className="flip-face flip-back panel-soft items-center justify-center p-8 text-center" aria-hidden={!flipped}>
                  <span className="max-w-md text-[16px] leading-[1.7]" style={{ color: "var(--heading)" }}><Rich text={card.def} /></span>
                  <span className="note absolute bottom-6">{lessonById(card.lesson)?.title}, page {card.page}</span>
                </span>
              </span>
            </button>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2">
              <button className="btn btn-quiet" onClick={stillLearning}>Still learning</button>
              <button className="btn btn-primary" onClick={knowIt}><Check size={14} strokeWidth={2} /> I know it</button>
            </div>
            <p className="note mt-3">
              “I know it” removes the card from the round. “Still learning” sends it to the back, so it comes round again.
            </p>

            <div className="segbar mt-8 !gap-[3px]" role="img" aria-label={`${learned} of ${all.length} cards in this selection are known`}>
              {all.map(t => <span key={t.id} className={`seg ${known.includes(t.id) ? "ok" : ""}`} />)}
            </div>
          </>
        )}
      </div>
    </>
  );
}
