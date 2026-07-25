import { useState } from "react";
import { Tela, Titulo, Botao, Sobrescrito, Filete } from "../componentes/base";

export default function Votacao({ jogadores, rodada, aoConfirmar }) {
  const [acusados, setAcusados] = useState([]);
  const alvo = rodada.cismaticos.length;

  function alternar(i) {
    if (acusados.includes(i)) {
      setAcusados(acusados.filter((x) => x !== i));
    } else if (acusados.length < alvo) {
      setAcusados([...acusados, i]);
    }
  }

  const completo = acusados.length === alvo;

  return (
    <Tela>
      <header className="pt-2 text-center">
        <Sobrescrito>Votação</Sobrescrito>
        <Titulo tamanho="text-[1.35rem]">
          {alvo === 1 ? "Quem o grupo acusou?" : `Quem são os ${alvo} cismáticos?`}
        </Titulo>
        <Filete className="my-5" />
        <p className="text-[0.85rem] text-cal/45">
          Contem os votos em voz alta e marquem {alvo === 1 ? "o acusado" : "os acusados"} aqui.
        </p>
      </header>

      <div className="flex-1 py-6">
        <div className="grid grid-cols-2 gap-2">
          {jogadores.map((nome, i) => {
            const marcado = acusados.includes(i);
            return (
              <button
                key={i}
                onClick={() => alternar(i)}
                aria-pressed={marcado}
                className={`rounded-sm border px-3 py-4 text-[0.9rem] transition active:scale-[0.98] ${
                  marcado
                    ? "border-sangue bg-sangue/18 text-cal"
                    : "border-cal/12 text-cal/60 hover:border-cal/30"
                }`}
              >
                {nome}
              </button>
            );
          })}
        </div>
      </div>

      <Botao onClick={() => aoConfirmar(acusados)} disabled={!completo}>
        {completo
          ? "Confirmar acusação"
          : `Faltam ${alvo - acusados.length} de ${alvo}`}
      </Botao>
    </Tela>
  );
}
