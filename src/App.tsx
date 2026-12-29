import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { HelpModal, Sidebar, Topbar } from "./components/chrome";
import Dashboard from "./views/Dashboard";
import { LessonList, LessonPage } from "./views/Lessons";
import Quiz from "./views/Quiz";
import Flashcards from "./views/Flashcards";
import { Glossary } from "./views/Reference";
import Rules from "./views/Rules";
import Important from "./views/Important";
import Tutorials from "./views/Tutorials";
import { ColorsPage, ProgressPage } from "./views/Record";
import { EMPTY_RECORD, LESSONS, TERMS, lessonById, loadDisplay, loadRecord, loadTheme, saveDisplay, saveRecord, saveTheme } from "./data/content";
import type { DisplayPrefs, QuizRecord, StudyRecord } from "./data/content";
import type { View } from "./types";

const CRUMBS: Record<View["name"], string[]> = {
  dashboard: ["Study", "Dashboard"],
  lessons: ["Study", "Lessons"],
  lesson: ["Lessons"],
  tutorials: ["Study", "Tutorials"],
  glossary: ["Study", "Glossary"],
  quiz: ["Practice", "Quiz"],
  flashcards: ["Practice", "Flashcards"],
  rules: ["Study", "Rules"],
  important: ["Practice", "Important revision"],
  progress: ["Record", "Progress"],
  settings: ["Record", "Colors"],
};

const toggle = (list: string[], id: string, on: boolean) => (on ? [...new Set([...list, id])] : list.filter(x => x !== id));

export default function App() {
  const [view, setView] = useState<View>({ name: "dashboard" });
  const [visit, setVisit] = useState(0); // remounts the page on every navigation
  const [theme, setTheme] = useState(loadTheme);
  const [record, setRecord] = useState<StudyRecord>(loadRecord);
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [display, setDisplay] = useState<DisplayPrefs>(loadDisplay);
  const [sideCollapsed, setSideCollapsed] = useState<boolean>(() => {
    try { return localStorage.getItem("bp-side") === "1"; } catch { return false; }
  });

  useEffect(() => { document.documentElement.dataset.theme = theme; saveTheme(theme); }, [theme]);
  useEffect(() => { saveRecord(record); }, [record]);
  /* reading size and bold text; compact layout when enlarged text leaves little room */
  useEffect(() => {
    try { localStorage.setItem("bp-side", sideCollapsed ? "1" : "0"); } catch { /* storage unavailable */ }
  }, [sideCollapsed]);
  useLayoutEffect(() => {
    const root = document.documentElement;
    const zoom = display.scale / 100;
    root.style.setProperty("--fs", String(zoom));
    root.classList.toggle("text-bold", display.bold);
    saveDisplay(display);
    const apply = () => {
      const w = window.innerWidth;
      const sidebar = w > 1000 ? (sideCollapsed ? 72 : 226) : w > 760 ? 72 : 0;
      root.classList.toggle("text-compact", zoom > 1 && (w - sidebar) / zoom < 1000);
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, [display, sideCollapsed]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const navigate = (v: View) => {
    setView(v); setVisit(n => n + 1); setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    // Release the clicked menu button, so Space and Enter act on the page
    (document.activeElement as HTMLElement | null)?.blur();
  };
  const closeHelp = useCallback(() => setHelpOpen(false), []);
  const setScale = useCallback((scale: number) => setDisplay(d => ({ ...d, scale })), []);
  const setBold = useCallback((bold: boolean) => setDisplay(d => ({ ...d, bold })), []);

  const addQuiz = (r: QuizRecord) => setRecord(x => ({ ...x, quizzes: [...x.quizzes, r] }));
  const markTerm = (id: string, on: boolean) => setRecord(x => ({ ...x, known: toggle(x.known, id, on) }));
  const markRead = (id: string, on: boolean) => setRecord(x => ({ ...x, read: toggle(x.read, id, on) }));

  const crumb = view.name === "lesson" ? ["Lessons", lessonById(view.id)?.title ?? ""] : CRUMBS[view.name];

  return (
    <div className={`shell${sideCollapsed ? " side-collapsed" : ""}`}>
      <Sidebar view={view} navigate={navigate} open={menuOpen} collapsed={sideCollapsed} close={() => setMenuOpen(false)} onHelp={() => setHelpOpen(true)} />
      <div className={`scrim ${menuOpen ? "on" : ""}`} onClick={() => setMenuOpen(false)} />
      <div className="maincol">
        <Topbar crumb={crumb} onMenu={() => setMenuOpen(true)} status={`${record.read.length} of ${LESSONS.length} lessons read`}
          profile={{ read: record.read.length, lessons: LESSONS.length, known: record.known.length, terms: TERMS.length }}
          display={display} onScale={setScale} onBold={setBold}
          onProgress={() => navigate({ name: "progress" })} onColors={() => navigate({ name: "settings" })}
          sideCollapsed={sideCollapsed} onToggleSide={() => setSideCollapsed(c => !c)} />
        <main className="content" key={visit}>
          {view.name === "dashboard" && <Dashboard navigate={navigate} record={record} />}
          {view.name === "lessons" && <LessonList navigate={navigate} record={record} />}
          {view.name === "lesson" && <LessonPage id={view.id} navigate={navigate} record={record} onRead={markRead} />}
          {view.name === "tutorials" && <Tutorials focus={view.focus} />}
          {view.name === "quiz" && <Quiz cfg={view.cfg} navigate={navigate} onFinish={addQuiz} />}
          {view.name === "flashcards" && <Flashcards initialScope={view.scope} known={record.known} onMark={markTerm} />}
          {view.name === "glossary" && <Glossary navigate={navigate} />}
          {view.name === "rules" && <Rules navigate={navigate} />}
          {view.name === "important" && <Important tab={view.tab} focus={view.focus} navigate={navigate} />}
          {view.name === "progress" && <ProgressPage record={record} navigate={navigate} onClear={() => setRecord(EMPTY_RECORD)} />}
          {view.name === "settings" && <ColorsPage theme={theme} setTheme={setTheme} display={display} onScale={setScale} onBold={setBold} />}
        </main>
      </div>
      {helpOpen && <HelpModal onClose={closeHelp} />}
    </div>
  );
}
