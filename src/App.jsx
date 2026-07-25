import { useEffect, useState } from "react";
import Inicio from "./telas/Inicio";
import Configuracao from "./telas/Configuracao";
import Distribuicao from "./telas/Distribuicao";
import Discussao from "./telas/Discussao";
import Votacao from "./telas/Votacao";
import UltimaChance from "./telas/UltimaChance";
import Resultado from "./telas/Resultado";
import { sortearRodada, pontuarRodada, maxCismaticos } from "./logica/sorteio";

const CHAVE = "cismatico:config";

const PADRAO = {
  qtdJogadores: 6,
  qtdCismaticos: 1,
  minutos: 3,
  categorias: ["biblia", "catecismo", "santos", "liturgia"],
  niveis: ["facil", "medio"],
  ultimaChance: true,
  mostrarCategoria: false,
  nomes: Array(6).fill(""),
};

function carregarConfig() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return PADRAO;
    const salvo = JSON.parse(bruto);
    const cfg = { ...PADRAO, ...salvo };
    // Sanidade: o arquivo pode ter vindo de uma versão anterior.
    cfg.qtdJogadores = Math.min(15, Math.max(3, cfg.qtdJogadores));
    cfg.qtdCismaticos = Math.min(maxCismaticos(cfg.qtdJogadores), Math.max(1, cfg.qtdCismaticos));
    cfg.nomes = Array.from({ length: cfg.qtdJogadores }, (_, i) => cfg.nomes?.[i] ?? "");
    if (!cfg.categorias?.length) cfg.categorias = PADRAO.categorias;
    if (!cfg.niveis?.length) cfg.niveis = PADRAO.niveis;
    return cfg;
  } catch {
    return PADRAO;
  }
}

export default function App() {
  const [cfg, setCfg] = useState(carregarConfig);
  const [tela, setTela] = useState("inicio");
  const [rodada, setRodada] = useState(null);
  const [desfecho, setDesfecho] = useState(null);
  const [placar, setPlacar] = useState([]);
  const [usadas, setUsadas] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(cfg));
    } catch {
      /* modo privativo pode bloquear — o jogo funciona sem salvar */
    }
  }, [cfg]);

  const jogadores = cfg.nomes.map((n, i) => (n.trim() ? n.trim() : `Jogador ${i + 1}`));

  function novaRodada() {
    const r = sortearRodada({
      jogadores,
      qtdCismaticos: cfg.qtdCismaticos,
      categorias: cfg.categorias,
      niveis: cfg.niveis,
      usadas,
    });
    if (!r) return;
    setRodada(r);
    setUsadas((u) => [r.palavra, ...u].slice(0, 40));
    setDesfecho(null);
    setTela("distribuicao");
  }

  function fecharRodada(resultado) {
    setPlacar((p) => {
      const base = jogadores.map((_, i) => p[i] ?? 0);
      return base.map((v, i) => v + resultado.pontos[i]);
    });
    setDesfecho(resultado);
    setTela("resultado");
  }

  function confirmarVotacao(acusados) {
    const acertou =
      acusados.length === rodada.cismaticos.length &&
      acusados.every((i) => rodada.cismaticos.includes(i));

    if (!acertou) {
      fecharRodada(
        pontuarRodada({
          jogadores,
          cismaticos: rodada.cismaticos,
          descobertos: false,
          acertouPalavra: false,
        })
      );
      return;
    }

    if (cfg.ultimaChance) {
      setTela("ultimaChance");
      return;
    }

    fecharRodada(
      pontuarRodada({
        jogadores,
        cismaticos: rodada.cismaticos,
        descobertos: true,
        acertouPalavra: false,
      })
    );
  }

  function responderUltimaChance(acertouPalavra) {
    fecharRodada(
      pontuarRodada({
        jogadores,
        cismaticos: rodada.cismaticos,
        descobertos: true,
        acertouPalavra,
      })
    );
  }

  function encerrar() {
    setPlacar([]);
    setUsadas([]);
    setRodada(null);
    setTela("inicio");
  }

  switch (tela) {
    case "config":
      return (
        <Configuracao
          cfg={cfg}
          setCfg={setCfg}
          aoComecar={novaRodada}
          aoVoltar={() => setTela("inicio")}
        />
      );

    case "distribuicao":
      return (
        <Distribuicao
          jogadores={jogadores}
          rodada={rodada}
          cfg={cfg}
          aoConcluir={() => setTela("discussao")}
        />
      );

    case "discussao":
      return (
        <Discussao
          jogadores={jogadores}
          rodada={rodada}
          cfg={cfg}
          aoVotar={() => setTela("votacao")}
        />
      );

    case "votacao":
      return (
        <Votacao jogadores={jogadores} rodada={rodada} aoConfirmar={confirmarVotacao} />
      );

    case "ultimaChance":
      return (
        <UltimaChance
          jogadores={jogadores}
          rodada={rodada}
          aoResponder={responderUltimaChance}
        />
      );

    case "resultado":
      return (
        <Resultado
          jogadores={jogadores}
          rodada={rodada}
          desfecho={desfecho}
          placar={placar}
          aoNovaRodada={novaRodada}
          aoEncerrar={encerrar}
        />
      );

    default:
      return (
        <Inicio
          temPartida={placar.length > 0}
          aoJogar={() => setTela("config")}
          aoRetomar={novaRodada}
        />
      );
  }
}
