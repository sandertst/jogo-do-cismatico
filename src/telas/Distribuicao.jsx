import { useState } from "react";
import { Tela, Botao, Sobrescrito, Filete } from "../componentes/base";
import banco, { CORES } from "../logica/sorteio";

export default function Distribuicao({ jogadores, rodada, cfg, aoConcluir }) {
  const [indice, setIndice] = useState(0);
  const [aberto, setAberto] = useState(false);
  const [jaViu, setJaViu] = useState(false);

  const categoria = banco[rodada.categoria];
  const fita = CORES[categoria.cor];
  const ehCismatico = rodada.cismaticos.includes(indice);
  const ultimo = indice === jogadores.length - 1;

  function abrir() {
    setAberto(true);
    setJaViu(true);
    if (navigator.vibrate) navigator.vibrate(12);
  }
  function fechar() {
    setAberto(false);
  }

  function avancar() {
    if (ultimo) {
      aoConcluir();
    } else {
      setIndice(indice + 1);
      setAberto(false);
      setJaViu(false);
    }
  }

  return (
    <Tela fita={fita}>
      <header className="pt-2 text-center">
        <Sobrescrito>
          Jogador {indice + 1} de {jogadores.length}
        </Sobrescrito>
        <h1 className="lapide mt-3 text-[1.35rem] font-semibold text-cal">
          {jogadores[indice]}
        </h1>
        <p className="mt-2 text-[0.82rem] text-cal/45">
          {jaViu ? "Solte para fechar e passe adiante." : "Segure o selo para ver."}
        </p>
      </header>

      <div className="flex flex-1 items-center justify-center py-6">
        <div
          role="button"
          tabIndex={0}
          aria-label="Segure para revelar sua palavra"
          className="sem-toque relative flex aspect-[3/4] w-full max-w-[19rem] cursor-pointer select-none items-center justify-center overflow-hidden rounded-sm border border-ouro/30 bg-nave/70"
          onPointerDown={abrir}
          onPointerUp={fechar}
          onPointerLeave={fechar}
          onPointerCancel={fechar}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              abrir();
            }
          }}
          onKeyUp={fechar}
        >
          {/* Halo dourado que acende junto com a revelação */}
          <div
            aria-hidden="true"
            data-aberto={aberto}
            className="halo pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(201,162,39,0.22), transparent 62%)",
            }}
          />

          {/* Selo fechado */}
          <div
            data-aberto={aberto}
            className="brasao absolute inset-0 flex flex-col items-center justify-center gap-4"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-ouro/45">
              <span className="lapide text-xl text-ouro">✠</span>
            </div>
            <span className="lapide text-[0.6rem] text-cal/35">Sigilo</span>
          </div>

          {/* Conteúdo revelado */}
          <div
            data-aberto={aberto}
            className="postigo absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            {ehCismatico ? (
              <>
                <span className="lapide text-[0.6rem] text-sangue/80">Você é o</span>
                <p className="lapide mt-3 text-[1.7rem] font-bold leading-tight text-sangue">
                  Cismático
                </p>
                <Filete className="my-5 w-24" />
                <p className="text-[0.85rem] leading-relaxed text-cal/55">
                  Você não recebeu palavra alguma. Ouça, deduza e finja bem.
                </p>
              </>
            ) : (
              <>
                <span className="lapide text-[0.6rem] text-ouro/70">
                  {cfg.mostrarCategoria ? categoria.nome : "A palavra"}
                </span>
                <p className="lapide mt-4 text-[1.5rem] font-semibold leading-tight text-ouro-claro">
                  {rodada.palavra}
                </p>
                <Filete className="my-5 w-24" />
                <p className="text-[0.85rem] leading-relaxed text-cal/55">
                  Dê uma pista de uma palavra. Nem óbvia demais, nem inútil.
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      <Botao onClick={avancar} disabled={!jaViu}>
        {ultimo ? "Todos viram — começar" : "Passar o celular"}
      </Botao>
      {cfg.mostrarCategoria && (
        <p className="pt-3 text-center text-[0.72rem] text-cal/30">
          Categoria da rodada: {categoria.nome}
        </p>
      )}
    </Tela>
  );
}
