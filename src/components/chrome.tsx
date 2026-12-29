import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  Activity, ALargeSmall, Bold, BookOpen, CircleHelp, ClipboardList, Layers, LayoutDashboard, Menu,
  Microscope, Minus, NotebookText, Palette, PanelLeftClose, PanelLeftOpen, Plus,
  Sigma, Star, TrendingUp, X, ChevronDown,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { NavFn, View } from "../types";
import { fig } from "../data/content";
import type { DisplayPrefs, Fig } from "../data/content";
import { Rich } from "./Rich";
import { ReadingControls } from "./Reading";

/* White card, corner marks, caption row */
export function Figure({ f, n, className = "", maxH = 420 }: { f: Fig; n: string; className?: string; maxH?: number }) {
  return (
    <figure className={`fig-frame ${className}`}>
      <div className="fig-inner">
        <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
        <img src={fig(f.src)} alt={f.caption} style={{ maxHeight: maxH }} />
      </div>
      <figcaption className="mt-2 flex items-baseline gap-2 border-t px-1 pb-0.5 pt-2.5" style={{ borderColor: "var(--divider)" }}>
        <span className="plate-label flex-none">Fig. {n} |</span>
        <span className="note flex-1">{f.caption}</span>
        <span className="mono flex-none text-[10.5px]" style={{ color: "var(--secondary)" }}>p. {f.page}</span>
      </figcaption>
    </figure>
  );
}

interface SideProps { view: View; navigate: NavFn; open: boolean; collapsed: boolean; close: () => void; onHelp: () => void }

type Item = { label: string; icon: LucideIcon; views: View["name"][]; to: View };
const GROUPS: { label: string; items: Item[] }[] = [
  { label: "Study", items: [
    { label: "Dashboard", icon: LayoutDashboard, views: ["dashboard"], to: { name: "dashboard" } },
    { label: "Lessons", icon: BookOpen, views: ["lessons", "lesson"], to: { name: "lessons" } },
    { label: "Tutorials", icon: Microscope, views: ["tutorials"], to: { name: "tutorials" } },
    { label: "Rules", icon: Sigma, views: ["rules"], to: { name: "rules" } },
    { label: "Glossary", icon: NotebookText, views: ["glossary"], to: { name: "glossary" } },
  ] },
  { label: "Practice", items: [
    { label: "Quiz", icon: ClipboardList, views: ["quiz"], to: { name: "quiz", cfg: { scope: "all", count: 10, source: "all" } } },
    { label: "Flashcards", icon: Layers, views: ["flashcards"], to: { name: "flashcards" } },
    { label: "Important revision prob & question", icon: Star, views: ["important"], to: { name: "important" } },
  ] },
  { label: "Record", items: [
    { label: "Progress", icon: TrendingUp, views: ["progress"], to: { name: "progress" } },
    { label: "Colors", icon: Palette, views: ["settings"], to: { name: "settings" } },
  ] },
];

export function Sidebar({ view, navigate, open, collapsed, close, onHelp }: SideProps) {
  return (
    <aside className={`sidebar${open ? " open" : ""}${collapsed ? " collapsed" : ""}`} aria-label="Main menu">
      <div className="side-head flex items-center gap-3 px-[18px] pb-5 pt-6">
        <div className="flex h-9 w-9 flex-none items-center justify-center rounded-[5px]" style={{ background: "var(--sel-bg)", color: "var(--sel-text)" }}>
          <Activity size={19} strokeWidth={1.65} />
        </div>
        <div className="side-label leading-tight">
          <div className="font-serif text-[17px] tracking-[-0.4px]" style={{ color: "var(--sidebar-text)" }}>BIOPHYSICS</div>
          <div className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[1.6px]" style={{ color: "var(--sidebar-dim)" }}>Study notes</div>
        </div>
        <button onClick={close} className="ml-auto hidden cursor-pointer p-1 max-[760px]:block" style={{ color: "var(--sidebar-dim)" }} aria-label="Close menu">
          <X size={16} strokeWidth={1.65} />
        </button>
      </div>
      <div className="mx-5 h-px flex-none" style={{ background: "var(--sidebar-hover)" }} />

      <nav className="flex-1 overflow-y-auto pb-3">
        {GROUPS.map(g => (
          <div key={g.label}>
            <div className="side-group">{g.label}</div>
            {g.items.map(it => {
              const active = it.views.includes(view.name);
              return (
                <button key={it.label} className={`side-link ${active ? "active" : ""}`} aria-current={active ? "page" : undefined}
                  onClick={() => navigate(it.to)} title={it.label} aria-label={it.label}>
                  <it.icon size={16} strokeWidth={1.65} className="flex-none" />
                  <span className="side-label leading-snug">{it.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="side-extra side-art mx-5 mb-4 flex-col">
        <img src={fig("heart")} alt="Line drawing of the heart" />
        <p className="mt-2 text-center font-serif text-[11px] italic" style={{ color: "var(--sidebar-dim)" }}>Fig. 01 The heart</p>
      </div>
      <div className="mx-5 h-px flex-none" style={{ background: "var(--sidebar-hover)" }} />
      <button onClick={() => { onHelp(); close(); }} className="side-link !my-3 flex-none" title="Help" aria-label="Help">
        <CircleHelp size={16} strokeWidth={1.65} className="flex-none" />
        <span className="side-label">Help</span>
      </button>
    </aside>
  );
}

interface Profile { read: number; lessons: number; known: number; terms: number }

export function Topbar({ crumb, onMenu, status, profile, display, onScale, onBold, onProgress, onColors, sideCollapsed, onToggleSide }: {
  crumb: string[]; onMenu: () => void; status: string; profile: Profile;
  display: DisplayPrefs; onScale: (n: number) => void; onBold: (b: boolean) => void;
  onProgress: () => void; onColors: () => void;
  sideCollapsed: boolean; onToggleSide: () => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  const smaller = () => onScale(Math.max(90, display.scale - 5));
  const larger = () => onScale(Math.min(150, display.scale + 5));

  return (
    <header className="topbar">
      <div className="flex min-w-0 items-center gap-2">
        <button type="button" onClick={onToggleSide} className="side-toggle"
          aria-label={sideCollapsed ? "Expand side menu" : "Collapse side menu"}
          aria-expanded={!sideCollapsed}
          title={sideCollapsed ? "Expand side menu" : "Collapse side menu"}>
          {sideCollapsed ? <PanelLeftOpen size={17} strokeWidth={1.65} /> : <PanelLeftClose size={17} strokeWidth={1.65} />}
        </button>
        <button onClick={onMenu} className="menu-btn h-10 w-10 flex-none cursor-pointer items-center justify-center rounded-[5px] border"
          style={{ borderColor: "var(--border)", color: "var(--body)" }} aria-label="Open menu">
          <Menu size={16} strokeWidth={1.65} />
        </button>
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-[12px]" style={{ color: "var(--secondary)" }}>
          {crumb.map((c, i) => (
            <span key={i} className={`flex items-center gap-2 ${i === crumb.length - 1 ? "min-w-0" : "flex-none"}`}>
              {i > 0 && <span aria-hidden>/</span>}
              <span className="truncate" style={i === crumb.length - 1 ? { color: "var(--heading)", fontWeight: 500 } : undefined}>{c}</span>
            </span>
          ))}
        </nav>
      </div>
      <div className="flex flex-none items-center gap-3">
        <div className="ts-group" role="group" aria-label="Page text size">
          <span className="ts-label">
            <ALargeSmall size={15} strokeWidth={1.65} aria-hidden />
            <span className="ts-label-text">Text</span>
          </span>
          <button type="button" className="ts-btn" onClick={smaller} disabled={display.scale <= 90}
            aria-label="Decrease text size" title="Decrease text size">
            <Minus size={14} strokeWidth={1.65} />
          </button>
          <input className="ts-range" type="range" min={90} max={150} step={5}
            value={display.scale} onChange={e => onScale(Number(e.target.value))}
            aria-label="Text size percentage" aria-valuetext={`${display.scale} percent`} />
          <button type="button" className="ts-btn" onClick={larger} disabled={display.scale >= 150}
            aria-label="Increase text size" title="Increase text size">
            <Plus size={14} strokeWidth={1.65} />
          </button>
          <span className="ts-val" aria-live="polite">{display.scale}%</span>
          <button type="button" className={`ts-btn ts-bold${display.bold ? " on" : ""}`}
            onClick={() => onBold(!display.bold)} aria-pressed={display.bold}
            aria-label="Bold page text" title="Bold page text">
            <Bold size={14} strokeWidth={1.65} />
          </button>
        </div>
        <span className="note hidden lg:block">{status}</span>
        <div ref={box} className="relative">
          <button type="button" onClick={() => setOpen(o => !o)} aria-haspopup="dialog" aria-expanded={open} aria-label="Profile and reading options"
            className="flex cursor-pointer items-center gap-1.5 rounded-full">
            <span className="flex h-8 w-8 items-center justify-center rounded-full font-serif text-[13px]" style={{ background: "var(--sel-bg)", color: "var(--sel-text)" }}>S</span>
            <ChevronDown size={15} strokeWidth={1.65} style={{ color: "var(--secondary)", transform: open ? "rotate(180deg)" : undefined, transition: "transform .16s" }} />
          </button>
          {open && (
            <div className="menu-pop" role="dialog" aria-label="Profile and reading">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full font-serif text-[17px]" style={{ background: "var(--sel-bg)", color: "var(--sel-text)" }}>S</span>
                <div className="min-w-0">
                  <div className="font-serif text-[18px] leading-tight" style={{ color: "var(--heading)" }}>Student</div>
                  <div className="note mt-0.5">{profile.read} of {profile.lessons} lessons read<br />{profile.known} of {profile.terms} cards known</div>
                </div>
              </div>
              <div className="my-4 h-px" style={{ background: "var(--divider)" }} />
              <ReadingControls scale={display.scale} onScale={onScale} bold={display.bold} onBold={onBold} />
              <div className="my-4 h-px" style={{ background: "var(--divider)" }} />
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <button type="button" className="link" onClick={() => { setOpen(false); onProgress(); }}>Progress</button>
                <button type="button" className="link" onClick={() => { setOpen(false); onColors(); }}>Colors &amp; reading</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export function PageHeader({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <div className="rise mb-9 max-w-3xl">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="page-title mt-3">{title}</h1>
      <p className="mt-4 text-[14px] leading-relaxed" style={{ color: "var(--secondary)" }}>{desc}</p>
    </div>
  );
}

export function Reveal({ q, meta, children }: { q: ReactNode; meta?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b last:border-b-0" style={{ borderColor: "var(--divider)" }}>
      <button className="lesson-row flex w-full cursor-pointer items-start gap-4 px-5 py-4 text-left sm:px-6" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className="flex-1 text-[14px] leading-relaxed" style={{ color: "var(--heading)" }}>{q}</span>
        {meta && <span className="mono flex-none pt-1 text-[11px]" style={{ color: "var(--secondary)" }}>{meta}</span>}
        <ChevronDown size={16} strokeWidth={1.65} className="mt-0.5 flex-none" style={{ color: "var(--label)", transform: open ? "rotate(180deg)" : undefined, transition: "transform .16s" }} />
      </button>
      {open && <div className="rise px-5 pb-6 sm:px-6">{children}</div>}
    </div>
  );
}

export function Modal({ onClose, label, children, wide }: { onClose: () => void; label: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="overlay" onClick={onClose}>
      <div className={`popup p-7 ${wide ? "!max-w-[760px]" : ""}`} role="dialog" aria-modal="true" aria-label={label} onClick={e => e.stopPropagation()}>{children}</div>
    </div>
  );
}

export function HelpModal({ onClose }: { onClose: () => void }) {
  const keys = [["1–4", "choose an answer"], ["Enter", "next question"], ["Space", "turn a flashcard"], ["→", "keep a flashcard for later"], ["Esc", "close a pop-up"]];
  return (
    <Modal onClose={onClose} label="Help">
      <h2 className="panel-title">How to use this app</h2>
      <ul className="points mt-5">
        <li><Rich text="**Lessons** hold the handout's text and figures. Page numbers match the ones printed on your pages." /></li>
        <li><Rich text="**Tutorials** holds your practical tutorial, section by section." /></li>
        <li><Rich text="**Quiz** marks each answer at once. The questions are shuffled in a new random order on every attempt. “From the handout” ones are printed in your PDF; the others were written from its text." /></li>
        <li><Rich text="**Flashcards** come in random order. “I know it” removes a card from the round; “Still learning” sends it to the back. Turn a card with the space bar." /></li>
        <li><Rich text="**Side menu:** press the panel button at the top left to collapse the menu to icons only and free page space. Press it again to expand it." /></li>
        <li><Rich text="**Text size:** the Text bar at the top of the page (minus, slider, plus) changes the size of the page text from 90% to 150%. The B button makes the page text bold. The same options are in your profile." /></li>
        <li><Rich text="**Profile** (the circle at the top right) also has the text-size slider and the bold-text check." /></li>
        <li><Rich text="**Handwritten notes** on your pages are shown separately from the printed text." /></li>
        <li><Rich text="**Rules** collects every law and formula from all your files." /></li>
        <li><Rich text="**Important revision prob &amp; question** holds the revision slides, the question sheet, the revision MCQs and the lecture problems." /></li>
        <li><Rich text="**Progress** is saved in this browser only." /></li>
      </ul>
      <div className="mt-6 border-t pt-4" style={{ borderColor: "var(--divider)" }}>
        {keys.map(([k, d]) => (
          <div key={k} className="flex gap-4 py-1 text-[13px]"><span className="mono w-14 text-[12px]" style={{ color: "var(--label)" }}>{k}</span><span>{d}</span></div>
        ))}
      </div>
      <button className="btn btn-primary mt-6 w-full" onClick={onClose} autoFocus>Close</button>
    </Modal>
  );
}
