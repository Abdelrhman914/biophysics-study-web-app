/* MathJax 3 settings. Must run before the MathJax files are imported. */
declare global {
  interface Window { MathJax: any }
}

window.MathJax = {
  startup: { typeset: false },                 // React places each expression itself
  asciimath: { delimiters: [["`", "`"]] },     // AsciiMath is written between backticks
  svg: { fontCache: "none" },                  // every expression is self-contained
};

export {};
