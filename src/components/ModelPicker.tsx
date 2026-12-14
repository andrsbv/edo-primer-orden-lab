import type { ModelKind } from "../lib/model";

export function ModelPicker({
  kind,
  onChange,
}: {
  kind: ModelKind;
  onChange: (kind: ModelKind) => void;
}) {
  return (
    <div className="directions" role="group" aria-label="Sentido del cambio">
      {(["growth", "decay"] as const).map((item) => {
        const growth = item === "growth";
        return (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-pressed={kind === item}
          >
            <svg viewBox="0 0 48 32" aria-hidden="true">
              <path d="M2 2v28h44" strokeOpacity=".45" />
              <path d={growth ? "M3 27Q33 26 44 2" : "M3 2Q10 26 44 27"} strokeWidth="2.5" />
            </svg>
            <span>{growth ? "Crecimiento" : "Decrecimiento"}</span>
            <small>{growth ? "k > 0" : "k < 0"}</small>
          </button>
        );
      })}
    </div>
  );
}
