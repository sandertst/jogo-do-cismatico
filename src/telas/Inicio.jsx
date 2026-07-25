import { Tela, Botao, Filete, Sobrescrito } from "../componentes/base";

export default function Inicio({ aoJogar, temPartida, aoRetomar }) {
  return (
    <Tela>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <Sobrescrito>Jogo de palavras · 3 a 15 jogadores</Sobrescrito>

        <h1 className="lapide mt-5 text-[2.6rem] font-bold leading-[0.95] text-cal">
          Jogo do
          <span className="mt-1 block text-ouro">Cismático</span>
        </h1>

        <Filete className="my-7 w-40" />

        <p className="max-w-[19rem] text-[0.95rem] leading-relaxed text-cal/65">
          Todos recebem a mesma palavra. Um recebe o vazio. Cada um dá uma pista —
          e o grupo decide quem está fingindo.
        </p>
      </div>

      <div className="space-y-3">
        {temPartida && (
          <Botao variante="ouro" onClick={aoRetomar}>
            Nova rodada
          </Botao>
        )}
        <Botao variante={temPartida ? "contorno" : "ouro"} onClick={aoJogar}>
          {temPartida ? "Mudar as regras" : "Preparar a partida"}
        </Botao>
        <p className="pt-2 text-center text-[0.72rem] text-cal/30">
          240 palavras · Bíblia, Catecismo, Santos e Liturgia
        </p>
      </div>
    </Tela>
  );
}
