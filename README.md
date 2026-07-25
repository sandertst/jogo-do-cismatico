# Jogo do Cismático

Jogo de palavras católicas para grupos de jovens, catequese, retiros e encontros de família.
Passa-e-joga: **um único celular** circula pela roda. Funciona offline depois da primeira abertura.

---

## Como se joga

1. **Configuração** — número de jogadores (3 a 15), quantos cismáticos, categorias, dificuldade e o tempo de discussão.
2. **Distribuição** — o celular passa de mão em mão. Cada um segura o selo para ver a palavra da rodada. O Cismático vê apenas o aviso de que é o Cismático: **nenhuma palavra, nenhuma dica**.
3. **Discussão** — na ordem sorteada, cada jogador diz **uma palavra** relacionada ao tema. O Cismático precisa deduzir pelo que ouve e improvisar algo plausível.
4. **Votação** — o grupo conta os votos em voz alta e marca no app quem foi acusado.
5. **Última chance** — se o grupo acertar, o Cismático ainda pode apontar a palavra certa entre seis alternativas e empatar a rodada.
6. **Placar** — os pontos acumulam entre rodadas.

### Pontuação

| Situação | Resultado |
|---|---|
| O Cismático escapa da votação | +2 para cada cismático |
| Descoberto, mas acerta a palavra na última chance | +1 para todos |
| Descoberto e erra a palavra | +1 para cada fiel |

---

## Banco de palavras

240 verbetes, em `src/dados/palavras.json`.

| Categoria | Fácil | Médio | Difícil | Cor litúrgica |
|---|---|---|---|---|
| Bíblia | 20 | 20 | 20 | Verde |
| Catecismo | 20 | 20 | 20 | Roxo |
| Vida dos Santos | 20 | 20 | 20 | Vermelho |
| Liturgia e Sacramentos | 20 | 20 | 20 | Dourado |

Os termos da categoria **Catecismo** foram conferidos contra o texto do Catecismo da Igreja Católica — a grafia usada no app é a brasileira (Batismo, Matrimônio), não a da edição portuguesa.

### Acrescentar palavras

Abra `src/dados/palavras.json` e inclua no array do nível desejado:

```json
"facil": [
  "Arca de Noé",
  "Sua palavra nova aqui"
]
```

Salve. Se o servidor estiver rodando, a página recarrega sozinha. Nenhum outro arquivo precisa ser tocado.

### Acrescentar uma categoria inteira

No mesmo arquivo, adicione um bloco no mesmo formato:

```json
"doutores": {
  "nome": "Doutores da Igreja",
  "cor": "roxo",
  "descricao": "Os grandes mestres da doutrina.",
  "niveis": { "facil": [...], "medio": [...], "dificil": [...] }
}
```

Cores aceitas: `verde`, `roxo`, `vermelho`, `dourado`. A categoria aparece sozinha na tela de configuração.

---

## Rodar na sua máquina

Precisa do Node.js 18 ou superior.

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

Para testar o modo offline e o PWA, é preciso gerar a versão de produção — o service worker fica desligado em desenvolvimento de propósito:

```bash
npm run build
npm run preview
```

---

## Publicar no Vercel

### 1. Subir para o GitHub

```bash
git init
git add .
git commit -m "Jogo do Cismático"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/jogo-do-cismatico.git
git push -u origin main
```

### 2. Importar no Vercel

1. Entre em `vercel.com` e faça login com a conta do GitHub.
2. **Add New → Project**.
3. Escolha o repositório `jogo-do-cismatico` e clique em **Import**.
4. O Vercel reconhece o Vite sozinho. Confira apenas que está assim:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. **Deploy**. Leva cerca de um minuto.

O endereço sai como `jogo-do-cismatico.vercel.app`.

### Alternativa pela linha de comando

```bash
npm i -g vercel
vercel        # deploy de teste
vercel --prod # deploy definitivo
```

### Atualizar depois

Todo `git push` na branch `main` gera um novo deploy automático.

```bash
git add .
git commit -m "Novas palavras"
git push
```

---

## Instalar no celular

Abra o endereço do Vercel no navegador do celular.

- **Android (Chrome)** — menu ⋮ → *Instalar aplicativo*.
- **iPhone (Safari)** — botão de compartilhar → *Adicionar à Tela de Início*.

Depois de instalado e aberto uma vez com internet, o jogo funciona sem rede — o que resolve o problema de salão paroquial e acampamento sem sinal.

---

## Estrutura

```
jogo-do-cismatico/
├── index.html
├── vercel.json                  rewrite de SPA + cache do service worker
├── public/
│   ├── manifest.webmanifest     PWA
│   ├── sw.js                    cache offline
│   └── icone-*.png
└── src/
    ├── App.jsx                  máquina de estados da partida
    ├── index.css                tokens de cor e tipografia
    ├── dados/palavras.json      ← o banco de palavras
    ├── logica/sorteio.js        sorteio, anti-repetição e pontuação
    ├── componentes/base.jsx     botões, painéis, contadores
    └── telas/
        ├── Inicio.jsx
        ├── Configuracao.jsx
        ├── Distribuicao.jsx     o toque-e-segure
        ├── Discussao.jsx
        ├── Votacao.jsx
        ├── UltimaChance.jsx
        └── Resultado.jsx
```

## Detalhes que valem saber

- **Anti-repetição** — as últimas 40 palavras sorteadas não voltam a sair. Testado: 50 rodadas seguidas com um baralho de 40 palavras deram 40 palavras distintas.
- **Limite de cismáticos** — o app nunca deixa os cismáticos serem metade ou mais da mesa.
- **Configuração salva** — número de jogadores, nomes, categorias e ajustes ficam guardados no aparelho entre partidas. O placar não: ele zera quando você encerra.
- **Acessibilidade** — foco visível no teclado, `prefers-reduced-motion` respeitado, área de toque generosa.
