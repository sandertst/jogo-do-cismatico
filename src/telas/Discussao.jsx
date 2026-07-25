import { useEffect, useRef, useState } from "react";
import { Tela, Botao, Sobrescrito, Painel, Filete } from "../componentes/base";
import banco, { CORES } from "../logica/sorteio";

export default function Discussao({ jogadores, rodada, cfg, aoVotar }) {
  const total = cfg.minutos * 60;
  const [restante, setRestante] = useState(total);
  const [correndo, setCorrendo] = useState(true);
  const alertou = useRef(false);

  const categoria = banco[rodada.categoria];
  const fita = CORES[categoria.cor];

  useEffect(() => {
    if (!correndo || restante <= 0) return;
    const t = setInterval(() => setRestante((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [correndo, restante]);

  useEffect(() => {
    if (restante === 0 && !alertou.current) {
      alertou.current = true;
      if (navigator.vibrate) navigator.vibrate([120, 80, 120]);
    }
  }, [restante]);

  const min = String(Math.floor(restante / 60)).padStart(2, "0");
  const seg = String(restante % 60).padStart(2, "0");
  const progresso = total > 0 ? restante / total : 0;

  const raio = 78;
  const circ = 2 * Math.PI * raio;

  return (
    <Tela fita={fita}>
      <header className="pt-2 text-center">
        <Sobrescrito>Rodada de pistas</Sobrescrito>
        {cfg.mostrarCategoria && (
          <p className="lapide mt-3 text-[0.95rem] text-ouro-claro">{categoria.nome}</p>
        )}
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-8 py-6">
        <div className="relative">
          <svg width="190" height="190" viewBox="0 0 190 190" aria-hidden="true">
            <circle
              cx="95"
              cy="95"
              r={raio}
              fill="none"
              stroke="rgba(242,237,228,0.09)"
              strokeWidth="2"
            />
            <circle
              cx="95"
              cy="95"
              r={raio}
              fill="none"
              stroke={restante === 0 ? "#A8324A" : "#C9A227"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - progresso)}
              transform="rotate(-90 95 95)"
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="tabular lapide text-[2.2rem] font-semibold text-cal">
              {min}:{seg}
            </span>
            <button
              onClick={() => setCorrendo(!correndo)}
              className="lapide mt-1 text-[0.6rem] text-cal/40 hover:text-cal/70"
            >
              {correndo ? "Pausar" : "Continuar"}
            </button>
          </div>
        </div>

        <Painel className="w-full">
          <Sobrescrito>Ordem de fala</Sobrescrito>
          <Filete className="my-3" />
          <ol className="space-y-1.5">
            {rodada.ordemFala.map((idx, pos) => (
              <li key={idx} className="flex items-baseline gap-3 text-[0.9rem]">
                <span className="tabular lapide w-5 shrink-0 text-[0.62rem] text-ouro/60">
                  {pos + 1}
                </span>
                <span className="text-cal/80">{jogadores[idx]}</span>
              </li>
            ))}
          </ol>
        </Painel>
      </div>

      <Botao onClick={aoVotar}>Ir para a votação</Botao>
    </Tela>
  );
}
