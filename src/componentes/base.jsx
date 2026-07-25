export function Tela({ children, fita }) {
  return (
    <div className="entrar relative mx-auto flex min-h-dvh w-full max-w-[30rem] flex-col px-5 pb-8 pt-[max(1.5rem,env(safe-area-inset-top))]">
      {fita && (
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 h-full w-[3px] opacity-70"
          style={{ background: `linear-gradient(to bottom, ${fita}, transparent 85%)` }}
        />
      )}
      {children}
    </div>
  );
}

export function Sobrescrito({ children }) {
  return (
    <p className="lapide text-[0.62rem] font-semibold text-ouro/75">{children}</p>
  );
}

export function Titulo({ children, tamanho = "text-[1.6rem]" }) {
  return (
    <h1 className={`lapide ${tamanho} font-semibold leading-tight text-cal`}>{children}</h1>
  );
}

export function Filete({ className = "" }) {
  return <div aria-hidden="true" className={`filete ${className}`} />;
}

export function Botao({ children, variante = "ouro", className = "", ...props }) {
  const base =
    "w-full rounded-sm px-5 py-4 text-center text-[0.82rem] font-semibold transition active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-35 lapide";
  const estilos = {
    ouro: "bg-ouro text-vigilia hover:bg-ouro-claro",
    contorno:
      "border border-ouro/45 text-ouro-claro hover:border-ouro hover:bg-ouro/10",
    discreto: "text-cal/50 hover:text-cal/80",
  };
  return (
    <button className={`${base} ${estilos[variante]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function Painel({ children, className = "" }) {
  return (
    <div
      className={`rounded-sm border border-ouro/20 bg-nave/55 p-4 backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function Contador({ rotulo, valor, min, max, aoMudar }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <span className="text-[0.95rem] text-cal/85">{rotulo}</span>
      <div className="flex items-center gap-1">
        <BotaoPasso
          rotulo={`Diminuir ${rotulo}`}
          onClick={() => aoMudar(Math.max(min, valor - 1))}
          desabilitado={valor <= min}
        >
          −
        </BotaoPasso>
        <span className="tabular lapide w-11 text-center text-lg text-ouro-claro">{valor}</span>
        <BotaoPasso
          rotulo={`Aumentar ${rotulo}`}
          onClick={() => aoMudar(Math.min(max, valor + 1))}
          desabilitado={valor >= max}
        >
          +
        </BotaoPasso>
      </div>
    </div>
  );
}

function BotaoPasso({ children, rotulo, onClick, desabilitado }) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      onClick={onClick}
      disabled={desabilitado}
      className="h-10 w-10 rounded-sm border border-ouro/35 text-lg text-ouro-claro transition hover:bg-ouro/10 disabled:opacity-25"
    >
      {children}
    </button>
  );
}

export function Pilula({ ativo, onClick, children, cor }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={`rounded-sm border px-3 py-2.5 text-left text-[0.85rem] transition ${
        ativo
          ? "border-ouro/70 bg-ouro/12 text-cal"
          : "border-cal/12 text-cal/45 hover:border-cal/25"
      }`}
    >
      {cor && (
        <span
          aria-hidden="true"
          className="mr-2 inline-block h-2 w-2 align-middle"
          style={{ background: cor, opacity: ativo ? 1 : 0.35 }}
        />
      )}
      {children}
    </button>
  );
}
