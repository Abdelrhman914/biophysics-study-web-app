export interface QuizConfig {
  scope: string;                       // "all", "part-1".."part-3" or a lesson id
  count: number;
  source: "all" | "handout" | "notes"; // printed in the PDF, or written from its text
}

export type View =
  | { name: "dashboard" }
  | { name: "lessons" }
  | { name: "lesson"; id: string }
  | { name: "tutorials"; focus?: string }
  | { name: "rules" }
  | { name: "important"; tab?: "problems" | "questions" | "mcq" | "lecture"; focus?: string }
  | { name: "quiz"; cfg: QuizConfig }
  | { name: "flashcards"; scope?: string }
  | { name: "glossary" }
  | { name: "progress" }
  | { name: "settings" };

export type NavFn = (v: View) => void;
