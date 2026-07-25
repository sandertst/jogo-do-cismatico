import { useMemo, useState } from "react";
import { Tela, Titulo, Botao, Sobrescrito, Filete } from "../componentes/base";
import { alternativasUltimaChance } from "../logica/sorteio";

export default function UltimaChance({ jogadores, rodada, aoResponder }) {
  const opcoes = useMemo(() => alternativasUltimaChance(rodada), [rodada]);
  const [escolha, setEscolha] = useState(null);

  const nomes = rodada.cismaticos.map((i) => jogadores[i]).join(" e ");

  return (
    <Tela fita="#A8324A">
      <header className="pt-2 text-center">
        <Sobrescrito>Descoberto</Sobrescrito>
        <Titulo tamanho="text-[1.35rem]">Última chance</Titulo>
        <Filete className="my-5" />
        <p className="text-[0.88rem] leading-relaxed text-cal/60">
          <span className="text-sangue">{nomes}</span> — o grupo te pegou. Aponte a
          palavra correta e a rodada termina empatada.
        </p>
      </header>

      <div className="flex-1 py-6">
        <div className="space-y-2">
          {opcoes.map((op) => (
            <button
              key={op}
              onClick={() => setEscolha(op)}
              aria-pressed={escolha === op}
              className={`w-full rounded-sm border px-4 py-3.5 text-left text-[0.92rem] transition ${
                escolha === op
                  ? "border-ouro bg-ouro/12 text-cal"
                  : "border-cal/12 text-cal/60 hover:border-cal/30"
              }`}
            >
              {op}
            </button>
          ))}
        </div>
      </div>

      <Botao
        onClick={() => aoResponder(escolha === rodada.palavra)}
        disabled={!escolha}
      >
        Responder
      </Botao>
    </Tela>
  );
}
