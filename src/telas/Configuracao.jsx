import { useMemo } from "react";
import {
  Tela,
  Titulo,
  Botao,
  Painel,
  Contador,
  Pilula,
  Sobrescrito,
  Filete,
} from "../componentes/base";
import { CATEGORIAS, NIVEIS, CORES, maxCismaticos, montarBaralho } from "../logica/sorteio";

export default function Configuracao({ cfg, setCfg, aoComecar, aoVoltar }) {
  const teto = maxCismaticos(cfg.qtdJogadores);
  const disponiveis = useMemo(
    () => montarBaralho(cfg.categorias, cfg.niveis).length,
    [cfg.categorias, cfg.niveis]
  );

  function mudarQtd(n) {
    const nomes = [...cfg.nomes];
    while (nomes.length < n) nomes.push("");
    setCfg({
      ...cfg,
      qtdJogadores: n,
      nomes: nomes.slice(0, n),
      qtdCismaticos: Math.min(cfg.qtdCismaticos, maxCismaticos(n)),
    });
  }

  function alternar(campo, valor) {
    const atual = cfg[campo];
    const novo = atual.includes(valor)
      ? atual.filter((v) => v !== valor)
      : [...atual, valor];
    if (novo.length === 0) return; // pelo menos um sempre ativo
    setCfg({ ...cfg, [campo]: novo });
  }

  return (
    <Tela>
      <button
        onClick={aoVoltar}
        className="lapide mb-6 self-start text-[0.62rem] text-cal/40 hover:text-cal/70"
      >
        ← Voltar
      </button>

      <Titulo>Preparar a partida</Titulo>
      <Filete className="my-5" />

      <div className="space-y-5 pb-6">
        <Painel>
          <Contador
            rotulo="Jogadores"
            valor={cfg.qtdJogadores}
            min={3}
            max={15}
            aoMudar={mudarQtd}
          />
          <div className="filete" />
          <Contador
            rotulo="Cismáticos"
            valor={cfg.qtdCismaticos}
            min={1}
            max={teto}
            aoMudar={(v) => setCfg({ ...cfg, qtdCismaticos: v })}
          />
          <div className="filete" />
          <Contador
            rotulo="Discussão (minutos)"
            valor={cfg.minutos}
            min={1}
            max={10}
            aoMudar={(v) => setCfg({ ...cfg, minutos: v })}
          />
        </Painel>

        <section>
          <Sobrescrito>Categorias</Sobrescrito>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {CATEGORIAS.map((c) => (
              <Pilula
                key={c.id}
                cor={CORES[c.cor]}
                ativo={cfg.categorias.includes(c.id)}
                onClick={() => alternar("categorias", c.id)}
              >
                {c.nome}
              </Pilula>
            ))}
          </div>
        </section>

        <section>
          <Sobrescrito>Dificuldade</Sobrescrito>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {NIVEIS.map((n) => (
              <Pilula
                key={n.id}
                ativo={cfg.niveis.includes(n.id)}
                onClick={() => alternar("niveis", n.id)}
              >
                {n.nome}
              </Pilula>
            ))}
          </div>
          <p className="mt-2 text-[0.72rem] text-cal/35">
            {disponiveis} palavras no baralho.
          </p>
        </section>

        <section>
          <Sobrescrito>Ajustes</Sobrescrito>
          <div className="mt-3 space-y-2">
            <Interruptor
              rotulo="Última chance para o Cismático"
              detalhe="Descoberto, ele ainda pode adivinhar a palavra e empatar."
              ativo={cfg.ultimaChance}
              aoMudar={(v) => setCfg({ ...cfg, ultimaChance: v })}
            />
            <Interruptor
              rotulo="Mostrar a categoria a todos"
              detalhe="Facilita: o Cismático já sabe de que assunto se trata."
              ativo={cfg.mostrarCategoria}
              aoMudar={(v) => setCfg({ ...cfg, mostrarCategoria: v })}
            />
          </div>
        </section>

        <section>
          <Sobrescrito>Nomes (opcional)</Sobrescrito>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {cfg.nomes.map((nome, i) => (
              <input
                key={i}
                value={nome}
                maxLength={14}
                placeholder={`Jogador ${i + 1}`}
                onChange={(e) => {
                  const nomes = [...cfg.nomes];
                  nomes[i] = e.target.value;
                  setCfg({ ...cfg, nomes });
                }}
                className="rounded-sm border border-cal/12 bg-nave/40 px-3 py-2.5 text-[0.85rem] text-cal placeholder:text-cal/25 focus:border-ouro/50 focus:outline-none"
              />
            ))}
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 -mx-5 bg-gradient-to-t from-vigilia via-vigilia to-transparent px-5 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-4">
        <Botao onClick={aoComecar} disabled={disponiveis < 6}>
          Distribuir as palavras
        </Botao>
      </div>
    </Tela>
  );
}

function Interruptor({ rotulo, detalhe, ativo, aoMudar }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ativo}
      onClick={() => aoMudar(!ativo)}
      className={`flex w-full items-start gap-3 rounded-sm border px-3 py-3 text-left transition ${
        ativo ? "border-ouro/50 bg-ouro/8" : "border-cal/12"
      }`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border text-[0.7rem] ${
          ativo ? "border-ouro bg-ouro text-vigilia" : "border-cal/25 text-transparent"
        }`}
      >
        ✓
      </span>
      <span>
        <span className="block text-[0.88rem] text-cal/90">{rotulo}</span>
        <span className="mt-0.5 block text-[0.72rem] leading-snug text-cal/40">{detalhe}</span>
      </span>
    </button>
  );
}
