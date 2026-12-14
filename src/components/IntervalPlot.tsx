import { useState } from "react";
import { format, type Model } from "../lib/model";
import { interval } from "../lib/interval";

export function IntervalPlot({ model }: { model: Model }) {
  const [cursor, setCursor] = useState(50);
  const sample = interval(model, cursor);
  const y = (level: number) => 210 - 180 * level;
  const x = (percent: number) => 24 + 4.32 * percent;
  const points = Array.from({ length: 401 }, (_, i) => {
    const t = i / 4;
    return x(t) + "," + y(interval(model, t).level);
  }).join(" ");
  const time = format(sample.time, 3) + " " + model.unit;
  const exp = format(sample.exponential, 4);
  const line = format(sample.linear, 4);
  return (
    <figure className="interval-plot">
      <figcaption>¿Qué predice cada modelo?</figcaption>
      <p>La recta cambia a un ritmo fijo. La curva exponencial cambia en proporción a la cantidad presente. Ambas coinciden en los dos extremos.</p>
      <svg viewBox="0 0 480 245" role="img" aria-label="Curva exponencial y recta entre las dos medidas. El eje vertical abarca desde la cantidad menor hasta la mayor.">
        <g fill="none" stroke="currentColor">
          {Array.from({ length: 11 }, (_, i) =>
            <path key={i} opacity=".14" d={`M24 ${30+i*18}h432 M${x(i*10)} 30v180`} />
          )}
          <path d="M24 30V210H456" />
          <path d={`M24 ${y(interval(model, 0).level)} L456 ${y(interval(model, 100).level)}`} strokeDasharray="6 5" strokeWidth="2" />
          <polyline points={points} stroke="var(--accent)" strokeWidth="3.5" />
          <path d={`M${x(cursor)} 26v188`} opacity=".6" />
          <rect x={x(cursor)-4} y={y(sample.linearLevel)-4} width="8" height="8" fill="var(--surface)" strokeWidth="2" />
          <circle cx={x(cursor)} cy={y(sample.level)} r="6" stroke="var(--surface)" strokeWidth="2" fill="var(--accent)" />
        </g>
        <g fill="currentColor" fontSize="15">
          <text x="24" y="238">t = 0</text>
          <text x="456" y="238" textAnchor="end">{format(model.t1)} {model.unit}</text>
          <text x="24" y="17">mín. {format(Math.min(model.p0, model.p1))}</text>
          <text x="456" y="17" textAnchor="end">máx. {format(Math.max(model.p0, model.p1))}</text>
        </g>
      </svg>
      <label htmlFor="between">Tiempo <strong>{time}</strong></label>
      <input id="between" type="range" min="0" max="100" step="1" value={cursor}
        aria-valuetext={`${time}. Exponencial ${exp}. Recta ${line}.`}
        onChange={(event) => setCursor(event.target.valueAsNumber)} />
      <dl>
        <div><dt>● Exponencial</dt><dd>{exp}</dd></div>
        <div><dt>□ Recta</dt><dd>{line}</dd></div>
      </dl>
      <p>{cursor === 50
        ? "A mitad del intervalo, la curva da la media geométrica y la recta da la media aritmética."
        : "Las medidas fijan los extremos. Para elegir entre ambos modelos hace falta información adicional."}</p>
      <button type="button" onClick={() => setCursor(50)}>Volver al punto medio</button>
    </figure>
  );
}
