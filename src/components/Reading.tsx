import { useId } from "react";

export interface ReadingProps {
  scale: number;                 // text size in percent, 90–150
  onScale: (n: number) => void;
  bold: boolean;
  onBold: (b: boolean) => void;
}

/* Text-size slider and bold-text check, used in the profile and on the Colors page */
export function ReadingControls({ scale, onScale, bold, onBold }: ReadingProps) {
  const rangeId = useId();
  const boldId = useId();
  const dirty = scale !== 100 || bold;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={rangeId} className="text-[12px] font-semibold" style={{ color: "var(--heading)" }}>Text size</label>
        <span className="mono text-[11px]" style={{ color: "var(--label)" }} aria-live="polite">{scale}%</span>
      </div>
      <input
        id={rangeId}
        className="range mt-2.5"
        type="range"
        min={90}
        max={150}
        step={5}
        value={scale}
        onChange={e => onScale(Number(e.target.value))}
        aria-label="Text size percentage"
        aria-valuetext={`${scale} percent`}
      />
      <div className="mt-1 flex justify-between text-[10.5px]" style={{ color: "var(--secondary)" }} aria-hidden="true">
        <span>Smaller</span><span>Larger</span>
      </div>

      <label htmlFor={boldId} className="card mt-4 flex cursor-pointer items-center gap-3 px-3.5 py-3">
        <input id={boldId} type="checkbox" className="chk" checked={bold} onChange={e => onBold(e.target.checked)} />
        <span className="text-[13px]" style={{ color: "var(--heading)" }}>Bold text</span>
      </label>

      {dirty && (
        <button type="button" className="link mt-3" onClick={() => { onScale(100); onBold(false); }}>
          Reset to 100% and normal weight
        </button>
      )}
    </div>
  );
}
