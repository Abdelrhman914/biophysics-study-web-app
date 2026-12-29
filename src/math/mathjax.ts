/* MathJax 3 bundled into the app (no CDN).
   MathJax's AsciiMath reader is older code that fails in strict mode, and every
   bundled module is strict. So each file is embedded as text and run as a plain
   <script>. The order matters. */
import "./config";
import startup from "mathjax/es5/startup.js?raw";
import core from "mathjax/es5/core.js?raw";
import asciimath from "mathjax/es5/input/asciimath.js?raw";
import svg from "mathjax/es5/output/svg.js?raw";
import font from "mathjax/es5/output/svg/fonts/tex.js?raw";

for (const code of [startup, core, asciimath, svg, font]) {
  const el = document.createElement("script");
  el.textContent = code;
  document.head.appendChild(el);
}
