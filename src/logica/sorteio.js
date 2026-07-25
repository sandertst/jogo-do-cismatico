import banco from "../dados/palavras.json";

export const CATEGORIAS = Object.entries(banco).map(([id, c]) => ({
  id,
  nome: c.nome,
  cor: c.cor,
  descricao: c.descricao,
}));

export const NIVEIS = [
  { id: "facil", nome: "Fácil" },
  { id: "medio", nome: "Médio" },
  { id: "dificil", nome: "Difícil" },
];

/** Cores litúrgicas por categoria — a fita lateral do missal. */
export const CORES = {
  verde: "#4E8C57",
  roxo: "#6C4BB6",
  vermelho: "#A8324A",
  dourado: "#C9A227",
};

export function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Junta todas as palavras das categorias e níveis ativos. */
export function montarBaralho(categorias, niveis) {
  const fora = [];
  for (const cat of categorias) {
    for (const nivel of niveis) {
      const palavras = banco[cat]?.niveis?.[nivel] || [];
      for (const p of palavras) fora.push({ palavra: p, categoria: cat, nivel });
    }
  }
  return fora;
}

/** Máximo de cismáticos permitido: nunca metade ou mais da mesa. */
export function maxCismaticos(qtdJogadores) {
  return Math.max(1, Math.min(3, Math.ceil(qtdJogadores / 2) - 1));
}

/**
 * Sorteia a rodada. `usadas` é a lista de palavras recentes, para não repetir
 * na mesma noite; se o baralho esgotar, o histórico é ignorado.
 */
export function sortearRodada({ jogadores, qtdCismaticos, categorias, niveis, usadas = [] }) {
  const baralho = montarBaralho(categorias, niveis);
  if (baralho.length === 0) return null;

  let disponiveis = baralho.filter((c) => !usadas.includes(c.palavra));
  if (disponiveis.length === 0) disponiveis = baralho;

  const carta = disponiveis[Math.floor(Math.random() * disponiveis.length)];

  const indices = embaralhar(jogadores.map((_, i) => i));
  const cismaticos = indices.slice(0, qtdCismaticos).sort((a, b) => a - b);

  return {
    palavra: carta.palavra,
    categoria: carta.categoria,
    nivel: carta.nivel,
    cismaticos,
    ordemFala: embaralhar(jogadores.map((_, i) => i)),
  };
}

/**
 * Alternativas da última chance: a palavra certa mais 5 iscas da mesma
 * categoria e nível, para o Cismático apontar sem depender da honra alheia.
 */
export function alternativasUltimaChance({ palavra, categoria, nivel }) {
  const mesmoLote = (banco[categoria]?.niveis?.[nivel] || []).filter((p) => p !== palavra);
  let iscas = embaralhar(mesmoLote).slice(0, 5);

  if (iscas.length < 5) {
    const resto = Object.values(banco)
      .flatMap((c) => Object.values(c.niveis).flat())
      .filter((p) => p !== palavra && !iscas.includes(p));
    iscas = iscas.concat(embaralhar(resto).slice(0, 5 - iscas.length));
  }
  return embaralhar([palavra, ...iscas]);
}

/**
 * Pontuação da rodada.
 * - Cismáticos escapam da votação: +2 para cada cismático.
 * - Cismáticos descobertos, mas acertam a palavra: +1 para todos.
 * - Cismáticos descobertos e erram a palavra: +1 para cada fiel.
 */
export function pontuarRodada({ jogadores, cismaticos, descobertos, acertouPalavra }) {
  const pontos = jogadores.map(() => 0);
  const ehCismatico = (i) => cismaticos.includes(i);

  if (!descobertos) {
    jogadores.forEach((_, i) => {
      if (ehCismatico(i)) pontos[i] = 2;
    });
    return { pontos, vencedor: "cismaticos" };
  }

  if (acertouPalavra) {
    jogadores.forEach((_, i) => {
      pontos[i] = 1;
    });
    return { pontos, vencedor: "empate" };
  }

  jogadores.forEach((_, i) => {
    if (!ehCismatico(i)) pontos[i] = 1;
  });
  return { pontos, vencedor: "fieis" };
}

export default banco;
