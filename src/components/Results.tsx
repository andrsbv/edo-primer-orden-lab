import {
  ArrowDownRight,
  ArrowUpRight,
  CircleCheck,
} from "lucide-react";
import { Formula } from "./Formula";
import { format, tex, type Model } from "../lib/model";

export function Results({ model }: { model: Model }) {
  const growth = model.k > 0;
  const characteristic = Math.log(2) / Math.abs(model.k);
  return (
    <div className="results-panel" aria-live="polite">
      <div className="result-status">
        <CircleCheck size={16} /> Modelo resuelto
        <span>{growth ? "Crecimiento" : "Decrecimiento"}</span>
      </div>
      <span className="eyebrow">CONSTANTE DE PROPORCIONALIDAD</span>
      <div className="rate-result">
        <Formula math={`k \\approx ${tex(model.k, 10)}`} />
        <span>{model.unit}⁻¹</span>
      </div>
      <p className="result-interpretation">
        {growth
          ? "La cantidad aumenta en proporción a su valor actual."
          : "La cantidad disminuye en proporción a lo que queda."}
      </p>
      <div className="particular">
        <span className="eyebrow">SOLUCIÓN PARTICULAR</span>
        <Formula
          math={`P(t)\\approx ${tex(model.p0)}\\,e^{(${tex(model.k, 10)})t}`}
          block
        />
        <small>
          El coeficiente mostrado está redondeado. Los cálculos usan toda la
          precisión.
        </small>
      </div>
      <div className="result-facts">
        <div>
          <span>Cantidad inicial</span>
          <strong>{format(model.p0)}</strong>
          <small>t = 0 {model.unit}</small>
        </div>
        <div>
          <span>Cantidad observada</span>
          <strong>{format(model.p1)}</strong>
          <small>
            t = {format(model.t1)} {model.unit}
          </small>
        </div>
        <div>
          <span>{growth ? "Tiempo de duplicación" : "Vida media"}</span>
          <strong>
            {format(characteristic)} <small>{model.unit}</small>
          </strong>
          <small>
            {growth ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{" "}
            {growth ? "P → 2P" : "P → P/2"}
          </small>
        </div>
      </div>
      <div className="result-general">
        <div>
          <span>Ecuación diferencial</span>
          <Formula math={`\\frac{dP}{dt}=kP`} />
        </div>
        <div>
          <span>Solución general positiva</span>
          <Formula math={"P(t)=Ce^{kt},\\ C>0"} />
        </div>
      </div>
    </div>
  );
}
