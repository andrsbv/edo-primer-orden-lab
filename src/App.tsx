import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  CodeXml,
  Moon,
  Sun,
} from "lucide-react";
import { DataForm } from "./components/DataForm";
import { ModelPicker } from "./components/ModelPicker";
import { Results } from "./components/Results";
import { SolutionSteps } from "./components/SolutionSteps";
import { ValueTable } from "./components/ValueTable";
import { Bacteria } from "./components/Bacteria";
import { PopulationChart } from "./components/PopulationChart";
import { Formula } from "./components/Formula";
import { IntervalPlot } from "./components/IntervalPlot";
import {
  defaultHorizon,
  solve,
  type InputData,
  type InputErrors,
  type Model,
  type ModelKind,
} from "./lib/model";

function ModelWorkspace({ model }: { model: Model }) {
  const [horizon, setHorizon] = useState(() => defaultHorizon(model));
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <SolutionSteps model={model} />
      <ValueTable
        model={model}
        horizon={horizon}
        onHorizon={(value) => {
          setHorizon(value);
          setProgress(0);
          setPlaying(false);
        }}
      />
      <Bacteria
        model={model}
        horizon={horizon}
        progress={progress}
        onProgress={setProgress}
        playing={playing}
        onPlaying={setPlaying}
      />
      <PopulationChart
        model={model}
        horizon={horizon}
        progress={progress}
        onSeek={(value) => {
          setPlaying(false);
          setProgress(value);
        }}
      />
    </>
  );
}

const initialData: InputData = { p0: "100", t1: "5", p1: "200", unit: "h" };

export default function App() {
  const [kind, setKind] = useState<ModelKind>("growth");
  const [input, setInput] = useState<InputData>(initialData);
  const [errors, setErrors] = useState<InputErrors>({});
  const [model, setModel] = useState<Model | null>(null);
  const [solutionId, setSolutionId] = useState(0);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("edo-theme");
      if (saved === "dark" || saved === "light") return saved;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch {
      return "dark";
    }
  });
  const changeTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("edo-theme", next);
    } catch {
      /* Theme remains usable when browser storage is disabled. */
    }
  };
  const preview = solve(input, kind);
  const invalidate = () => {
    setModel(null);
    setErrors({});
  };
  const calculate = () => {
    const result = solve(input, kind);
    setErrors(result.errors);
    if (result.model) {
      setModel(result.model);
      setSolutionId((value) => value + 1);
      requestAnimationFrame(() => {
        const solution = document.getElementById("solucion");
        solution?.focus({ preventScroll: true });
        solution?.scrollIntoView({ block: "start" });
      });
    } else {
      setModel(null);
      const first = Object.keys(result.errors)[0];
      requestAnimationFrame(() => document.getElementById(first)?.focus());
    }
  };
  return (
    <div className={`app theme-${theme} mode-${kind}`}>
      <a className="skip-link" href="#contenido">
        Saltar al laboratorio
      </a>
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-mark brand-mark-logo">
            <img className="brand-logo" src="/ecotec-logo.svg" alt="Logo de ECOTEC" />
          </span>
          <span className="brand-stack">
            <strong>EDO<span>lab</span></strong>
            <span className="brand-label">ECOTEC</span>
          </span>
          <span className="brand-divider" />
          <span className="brand-subtitle">ECUACIONES DIFERENCIALES</span>
        </a>
        <nav aria-label="Navegación principal">
          <a className="nav-active" href="#laboratorio">
            Laboratorio
          </a>
          <a href="#guia">
            Guía del modelo
            <ArrowUpRight size={14} />
          </a>
        </nav>
        <button
          className="theme-toggle icon-button"
          aria-label={
            theme === "dark" ? "Activar tema claro" : "Activar tema oscuro"
          }
          onClick={changeTheme}
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </header>
      <main id="contenido">
        <section className="notebook" id="laboratorio">
          <div>
            <h1>Cambio exponencial</h1>
            <p>Elige la dirección del cambio y escribe dos mediciones. Ajusta el tiempo para comparar las predicciones.</p>
          </div>
          <Formula math={"\\frac{dP}{dt}=kP"} block />
        </section>
        <section className="workspace-grid" aria-label="Ajuste a dos mediciones">
          <div id="modelo">
            <ModelPicker
              kind={kind}
              onChange={(next) => {
                if (next === kind) return;
                // Switch the built-in examples together. Keep custom observations.
                if (input.p0 === "100" && input.t1 === "5" && input.unit === "h"
                  && input.p1 === (kind === "growth" ? "200" : "50")) {
                  setInput({ ...input, p1: next === "growth" ? "200" : "50" });
                }
                setKind(next);
                invalidate();
              }}
            />
            <div id="datos">
              <DataForm
                input={input}
                errors={errors}
                kind={kind}
                onChange={(next) => {
                  setInput(next);
                  invalidate();
                }}
                onSolve={calculate}
                onExample={() => {
                  setInput({
                    p0: "100",
                    p1: kind === "growth" ? "200" : "50",
                    t1: "5",
                    unit: "h",
                  });
                  invalidate();
                }}
                onReset={() => {
                  setInput({ p0: "", p1: "", t1: "", unit: "h" });
                  invalidate();
                }}
              />
            </div>
          </div>
          <div className="output-panel">
            {preview.model ? (
              <IntervalPlot model={preview.model} />
            ) : (
              <div className="missing-input">
                <h2>Faltan datos para trazar la curva</h2>
                <p>{Object.values(preview.errors)[0]}</p>
                <p>Para {kind === "growth" ? "crecer, la segunda medida debe superar la inicial." : "decrecer, la segunda medida debe ser menor que la inicial."}</p>
              </div>
            )}
          </div>
        </section>
        {model && (
          <section id="solucion" className="solved" aria-label="Solución" tabIndex={-1}>
            <div className="solution-ready">
              <Check size={16} />
              Modelo ajustado
              <a href="#desarrollo">Ver solución <ArrowUpRight size={15} /></a>
            </div>
            <Results model={model} />
            <div className="jump-list" role="navigation" aria-label="Resultados del ejercicio">
              <a href="#desarrollo">Desarrollo</a>
              <a href="#tabla">Tabla</a>
              <a href="#simulacion">Simulación</a>
              <a href="#grafica">Gráfica</a>
              <a href="#modelo">Editar medidas</a>
            </div>
          </section>
        )}
        {model && <ModelWorkspace key={solutionId} model={model} />}
        <section id="guia" className="guide">
          <div>
            <span className="eyebrow">
              <BookOpen size={15} />
              GUÍA DEL MODELO
            </span>
            <h2>¿Cuándo tiene sentido usar esta ecuación?</h2>
          </div>
          <div className="guide-content">
            <p>
              En un modelo exponencial, el cambio es proporcional a la cantidad
              actual. La constante <strong>k</strong> mantiene el mismo valor
              durante todo el intervalo.
            </p>
            <details>
              <summary>¿Dónde aparece en la vida real?</summary>
              <p>
                El crecimiento describe bacterias con recursos abundantes,
                poblaciones idealizadas e interés compuesto continuo. El
                decrecimiento puede describir desintegración radiactiva,
                eliminación de sustancias y reducción de una población
                bacteriana bajo condiciones controladas.
              </p>
            </details>
            <details>
              <summary>¿Qué supone este modelo?</summary>
              <p>
                Supone una cantidad positiva, una tasa proporcional constante y
                condiciones estables. No incorpora límites de recursos,
                competencia, migración ni efectos aleatorios. Para poblaciones
                con capacidad de carga, se necesita otro modelo, como el
                logístico.
              </p>
            </details>
            <details>
              <summary>¿Qué significan k y e?</summary>
              <p>
                k es la tasa de cambio relativa continua, expresada en unidades
                de tiempo inversas. No es exactamente el porcentaje discreto por
                intervalo. Ese porcentaje es 100(eᵏ − 1) para una unidad de
                tiempo. e ≈ 2,71828 es la base del logaritmo natural.
              </p>
            </details>
            <details>
              <summary>¿Y si la cantidad no cambia?</summary>
              <p>
                Si P(t₁) = P₀, entonces k = 0 y P(t) = P₀. Es una solución
                constante. Este laboratorio pide crecimiento o decrecimiento
                estricto y te avisa cuando tus datos describen ese caso.
              </p>
            </details>
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-identity">
          <a className="brand footer-brand" href="#">
            <span className="brand-mark brand-mark-logo footer-logo">
              <img className="brand-logo" src="/ecotec-logo.svg" alt="Logo de ECOTEC" />
            </span>
            <span className="brand-stack">
              <strong>EDO<span>lab</span></strong>
              <span className="brand-label">ECOTEC</span>
            </span>
          </a>
          <div className="footer-credit">
            <strong>Desarrollado por Erick Castro</strong>
          </div>
        </div>
        <a href="#modelo">Volver a las mediciones ↑</a>
        <a
          href="https://github.com/andrsbv/edo-primer-orden-lab"
          target="_blank"
          rel="noreferrer"
        >
          <CodeXml size={16} />
          Código del proyecto
          <ArrowUpRight size={14} />
        </a>
        <span>ECUACIONES DIFERENCIALES · PRIMER ORDEN</span>
      </footer>
    </div>
  );
}
