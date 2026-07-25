import { Tela, Titulo, Botao, Painel, Sobrescrito, Filete } from "../componentes/base";
import banco, { CORES, NIVEIS } from "../logica/sorteio";

const TEXTOS = {
  fieis: {
    titulo: "Os fiéis venceram",
    frase: "A cisma foi descoberta a tempo.",
  },
  cismaticos: {
    titulo: "O cismático venceu",
    frase: "Passou pela mesa inteira sem ser notado.",
  },
  empate: {
    titulo: "Empate",
    frase: "Descoberto, mas acertou a palavra no fio do navalha.",
  },
};

export default function Resultado({
  jogadores,
  rodada,
  desfecho,
  placar,
  aoNovaRodada,
  aoEncerrar,
}) {
  const categoria = banco[rodada.categoria];
  const fita = CORES[categoria.cor];
  const t = TEXTOS[desfecho.vencedor];

  const ranking = jogadores
    .map((nome, i) => ({ nome, pontos: placar[i] ?? 0 }))
    .sort((a, b) => b.pontos - a.pontos);

  return (
    <Tela fita={fita}>
      <header className="pt-4 text-center">
        <Sobrescrito>Fim da rodada</Sobrescrito>
        <Titulo tamanho="text-[1.5rem]">{t.titulo}</Titulo>
        <p className="mt-3 text-[0.85rem] text-cal/45">{t.frase}</p>
      </header>

      <Filete className="my-6" />

      <div className="flex-1 space-y-4">
        <Painel className="text-center">
          <Sobrescrito>A palavra era</Sobrescrito>
          <p className="lapide mt-3 text-[1.35rem] font-semibold leading-tight text-ouro-claro">
            {rodada.palavra}
          </p>
          <p className="mt-3 text-[0.72rem] text-cal/35">
            {categoria.nome} · {NIVEIS.find((n) => n.id === rodada.nivel)?.nome}
          </p>
        </Painel>

        <Painel>
          <Sobrescrito>
            {rodada.cismaticos.length === 1 ? "O cismático" : "Os cismáticos"}
          </Sobrescrito>
          <Filete className="my-3" />
          <div className="flex flex-wrap gap-2">
            {rodada.cismaticos.map((i) => (
              <span
                key={i}
                className="rounded-sm border border-sangue/50 bg-sangue/12 px-3 py-1.5 text-[0.85rem] text-cal"
              >
                {jogadores[i]}
              </span>
            ))}
          </div>
        </Painel>

        <Painel>
          <Sobrescrito>Placar</Sobrescrito>
          <Filete className="my-3" />
          <ol className="space-y-1.5">
            {ranking.map((r, i) => (
              <li key={r.nome + i} className="flex items-baseline justify-between text-[0.9rem]">
                <span className="text-cal/80">{r.nome}</span>
                <span className="tabular lapide text-ouro/80">{r.pontos}</span>
              </li>
            ))}
          </ol>
        </Painel>
      </div>

      <div className="space-y-3 pt-6">
        <Botao onClick={aoNovaRodada}>Nova rodada</Botao>
        <Botao variante="discreto" onClick={aoEncerrar}>
          Encerrar e zerar o placar
        </Botao>
      </div>
    </Tela>
  );
}
