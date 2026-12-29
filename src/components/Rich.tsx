import { Fragment, useLayoutEffect, useRef } from "react";

const cache = new Map<string, Node>();

/* A readable text version of AsciiMath, for screen readers and searching */
export const plain = (s: string) =>
  s.replace(/`|\*\*|\{::\}|\{:|:\}/g, "")
    .replace(/text\[\s*([^\]]*)\]/g, "$1")
    .replace(/text\(\s*([^)]*)\)/g, "$1")
    .replace(/\bDelta /g, "Δ").replace(/\bmu\b/g, "µ").replace(/\btau\b/g, "τ").replace(/\blambda\b/g, "λ")
    .replace(/\brho\b/g, "ρ").replace(/\bsigma\b/g, "σ").replace(/\beta\b/g, "η").replace(/\bpi\b/g, "π")
    .replace(/\bxx\b/g, "×").replace(/\bprop\b/g, "∝").replace(/->/g, "→").replace(/~~/g, "≈");

/* One AsciiMath expression, typeset by MathJax 3 */
function AsciiMath({ src }: { src: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    let node = cache.get(src);
    if (!node) {
      node = window.MathJax.asciimath2svg(src, { display: false }) as Node;
      cache.set(src, node);
    }
    ref.current!.replaceChildren(node.cloneNode(true));
  }, [src]);
  return <span ref={ref} className="am" role="math" aria-label={plain(src)} data-am={src} />;
}

/* Text with **bold** phrases and `AsciiMath` between backticks */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) => {
        const segs = part.split("`");
        const nodes = segs.map((s, j) => {
          if (j % 2 === 0) return s;
          // keep a following full stop or comma on the same line as its expression
          const tail = segs[j + 1]?.match(/^[.,;:!?)]+/)?.[0] ?? "";
          if (tail) segs[j + 1] = segs[j + 1].slice(tail.length);
          return <span key={j} className="whitespace-nowrap"><AsciiMath src={s} />{tail}</span>;
        });
        return i % 2 ? <strong key={i}>{nodes}</strong> : <Fragment key={i}>{nodes}</Fragment>;
      })}
    </>
  );
}
