/**
 * Uma cena por módulo, no mesmo traço. As cores vêm do card: currentColor (traço),
 * --p (objetos), e o verde destaca. "lift" é o card com mouse ou foco (globals.css).
 */
const MOVE = "transition-transform duration-500 ease-out";
const SPIN = `${MOVE} [transform-box:fill-box] origin-center`;
const paper = { fill: "var(--p)" };
const accent = { fill: "var(--tj-owl)", stroke: "none" };
const solid = { fill: "currentColor", stroke: "none" };
const onAccent = { fill: "var(--tj-on-owl)", stroke: "none" };
const accentLine = { stroke: "var(--tj-owl)" };

const ART: Record<string, React.ReactNode> = {
  // Editor de código
  E01: (
    <>
      <rect x="40" y="16" width="240" height="168" rx="18" {...paper} />
      <path d="M40 52h240" />
      <circle cx="62" cy="34" r="5" {...accent} />
      <circle cx="80" cy="34" r="5" {...solid} />
      <circle cx="98" cy="34" r="5" {...solid} />
      <path d="M86 84 66 102l20 18M234 84l20 18-20 18" />
      <g strokeWidth="9">
        <path d="M112 80h56" {...accentLine} />
        <path className={`${MOVE} lift:translate-x-3`} d="M128 102h74" />
        <path className={`${MOVE} delay-75 lift:translate-x-5`} d="M128 124h44" {...accentLine} />
        <path d="M112 146h32" />
      </g>
      <rect className="lift:animate-pulse" x="160" y="136" width="10" height="20" {...accent} />
    </>
  ),
  // Navegador e celular
  E02: (
    <>
      <g className={`${MOVE} lift:-translate-x-2`}>
        <rect x="30" y="24" width="206" height="146" rx="16" {...paper} />
        <path d="M30 56h206" />
        <circle cx="50" cy="40" r="4.5" {...solid} />
        <circle cx="66" cy="40" r="4.5" {...solid} />
        <rect x="50" y="74" width="72" height="76" rx="8" {...accent} />
        <path d="M140 82h44M140 104h34M140 126h24" />
      </g>
      <g className={`${MOVE} lift:-translate-y-2 lift:translate-x-2`}>
        <rect x="200" y="62" width="84" height="130" rx="18" {...paper} />
        <path d="M232 76h20" />
        <rect x="216" y="92" width="52" height="34" rx="7" {...accent} />
        <path d="M218 144h48M218 162h28" />
      </g>
    </>
  ),
  // Banco de dados e gráfico
  E03: (
    <>
      <path d="M44 48v104c0 14 26 24 58 24s58-10 58-24V48" {...paper} />
      <ellipse cx="102" cy="48" rx="58" ry="24" {...accent} />
      <ellipse cx="102" cy="48" rx="58" ry="24" />
      <path d="M44 84c0 14 26 24 58 24s58-10 58-24M44 118c0 14 26 24 58 24s58-10 58-24" />
      <path d="M186 176h100" />
      <g className="origin-bottom [transform-box:fill-box]">
        <rect className={`${MOVE} origin-bottom [transform-box:fill-box] lift:scale-y-125`} x="194" y="128" width="20" height="46" rx="5" {...solid} />
        <rect className={`${MOVE} origin-bottom delay-75 [transform-box:fill-box] lift:scale-y-125`} x="226" y="98" width="20" height="76" rx="5" {...solid} />
        <rect className={`${MOVE} origin-bottom delay-150 [transform-box:fill-box] lift:scale-y-125`} x="258" y="62" width="20" height="112" rx="5" {...accent} />
      </g>
    </>
  ),
  // Quadro ágil
  E04: (
    <>
      <rect x="28" y="18" width="264" height="164" rx="18" {...paper} />
      <path d="M116 18v164M204 18v164" />
      <path d="M48 42h32M136 42h32M224 42h32" strokeWidth="7" />
      <rect x="44" y="60" width="56" height="36" rx="8" {...solid} />
      <rect x="44" y="108" width="56" height="36" rx="8" />
      <rect x="132" y="108" width="56" height="36" rx="8" />
      <rect x="220" y="108" width="56" height="36" rx="8" {...solid} />
      <g className={`${MOVE} lift:translate-x-[88px]`}>
        <rect x="132" y="60" width="56" height="36" rx="8" {...accent} />
        <path d="m150 78 8 8 14-16" stroke="var(--tj-on-owl)" />
      </g>
    </>
  ),
  // Blocos de sistema ligados entre si
  E05: (
    <>
      <path d="M160 92v34M160 108H74v22M160 108h86v22" />
      <g className={`${MOVE} lift:-translate-y-2`}>
        <path d="m160 10 46 23v40l-46 23-46-23V33z" {...accent} />
        <path d="m160 10 46 23v40l-46 23-46-23V33zM114 33l46 23 46-23M160 56v40" />
      </g>
      {[74, 160, 246].map((x, i) => (
        <g key={x} className={`${MOVE} ${["lift:-translate-x-2", "lift:translate-y-1", "lift:translate-x-2"][i]}`}>
          <path d={`m${x} 122 32 16v30l-32 16-32-16v-30z`} {...paper} />
          <path d={`m${x} 122 32 16v30l-32 16-32-16v-30zM${x - 32} 138l32 16 32-16M${x} 154v30`} />
        </g>
      ))}
    </>
  ),
  // Ciclo contínuo sob a nuvem
  E06: (
    <>
      <path
        className={`${MOVE} lift:translate-x-3`}
        d="M122 84h84a27 27 0 0 0 3-54 40 40 0 0 0-74-6 31 31 0 0 0-13 60z"
        {...paper}
      />
      <path
        d="M160 142c-18-24-34-34-52-34a34 34 0 0 0 0 68c18 0 34-10 52-34s34-34 52-34a34 34 0 0 1 0 68c-18 0-34-10-52-34z"
        strokeWidth="12"
      />
      <path
        className="transition-[stroke-dashoffset] duration-1000 ease-in-out [stroke-dashoffset:0] lift:[stroke-dashoffset:-100]"
        d="M160 142c-18-24-34-34-52-34a34 34 0 0 0 0 68c18 0 34-10 52-34s34-34 52-34a34 34 0 0 1 0 68c-18 0-34-10-52-34z"
        pathLength="100"
        strokeDasharray="24 76"
        strokeWidth="12"
        {...accentLine}
      />
    </>
  ),
  // Escudo e cadeado
  E07: (
    <>
      <path d="M160 10c24 16 48 22 74 24v54c0 48-30 80-74 102-44-22-74-54-74-102V34c26-2 50-8 74-24z" {...paper} />
      <path className={`${MOVE} lift:translate-y-1.5`} d="M138 92V74a22 22 0 0 1 44 0v18" strokeWidth="8" />
      <rect x="122" y="90" width="76" height="58" rx="12" {...accent} />
      <path d="M160 112v14" stroke="var(--tj-on-owl)" strokeWidth="9" />
      <path d="M46 70v44M274 70v44M30 84v16M290 84v16" {...accentLine} />
    </>
  ),
  // Painel de indicadores
  E08: (
    <>
      <path d="M60 148a100 100 0 0 1 200 0z" {...paper} />
      <path d="M82 148a78 78 0 0 1 156 0" strokeWidth="18" />
      <path d="M199 80.500a78 78 0 0 1 39 67.500" strokeWidth="18" {...accentLine} />
      <g className={`${MOVE} [transform-origin:160px_148px] lift:rotate-[62deg]`}>
        <path d="m160 148-18-58" strokeWidth="8" />
      </g>
      <circle cx="160" cy="148" r="12" {...solid} />
      <path d="M92 178h40M152 178h76" strokeWidth="8" />
    </>
  ),
  // Servidores e rede
  E09: (
    <>
      {[20, 74, 128].map((y, i) => (
        <g key={y}>
          <rect x="36" y={y} width="140" height="44" rx="11" {...paper} />
          <circle className="lift:animate-pulse" style={{ animationDelay: `${i * 200}ms` }} cx="58" cy={y + 22} r="6" {...accent} />
          <path d={`M78 ${y + 22}h30M140 ${y + 14}v16M154 ${y + 14}v16`} />
        </g>
      ))}
      <path d="M176 42h36q20 0 20 20v14M176 96h36M176 150h36q20 0 20-20v-14" />
      <g className={`${SPIN} lift:scale-110`}>
        <circle cx="248" cy="96" r="36" {...paper} />
        <path d="M212 96h72M248 60c-20 22-20 50 0 72M248 60c20 22 20 50 0 72" {...accentLine} />
        <circle cx="248" cy="96" r="36" />
      </g>
    </>
  ),
  // Conversa em inglês
  E10: (
    <>
      <g className={`${MOVE} lift:-translate-x-1 lift:-translate-y-1.5`}>
        <path d="M54 18h116q18 0 18 18v52q0 18-18 18H92l-28 24v-24H54q-18 0-18-18V36q0-18 18-18z" {...paper} />
        <text x="112" y="80" fontSize="46" {...solid}>Hi!</text>
      </g>
      <g className={`${MOVE} lift:translate-x-1 lift:translate-y-1`}>
        <path d="M160 82h106q18 0 18 18v46q0 18-18 18h-8v22l-26-22h-72q-18 0-18-18v-46q0-18 18-18z" {...accent} />
        <path d="M160 82h106q18 0 18 18v46q0 18-18 18h-8v22l-26-22h-72q-18 0-18-18v-46q0-18 18-18z" />
        <text x="213" y="139" fontSize="42" {...onAccent}>Olá</text>
      </g>
    </>
  ),
  // Livro aberto e acentos
  G1: (
    <>
      <path d="M160 62c-30-20-68-24-116-20v124c48-4 86 0 116 18 30-18 68-22 116-18V42c-48-4-86 0-116 20z" {...paper} />
      <path d="M160 62v122" />
      <text x="102" y="134" fontSize="78" {...solid}>ã</text>
      <path d="M184 88c20-8 42-12 68-12M184 114c20-8 42-12 68-12M184 140c14-6 28-9 42-10" />
      <g className={`${MOVE} lift:-translate-y-1.5 lift:translate-x-2`}>
        <path d="m226 130 8-26 44-76 20 12-44 76z" {...accent} />
        <path d="m226 130 8-26 44-76 20 12-44 76zM234 104l20 12" />
      </g>
    </>
  ),
  // Conjuntos e porcentagem
  G2: (
    <>
      <circle className={`${MOVE} lift:translate-x-2.5`} cx="122" cy="100" r="74" {...paper} />
      <circle className={`${MOVE} lift:-translate-x-2.5`} cx="198" cy="100" r="74" {...paper} />
      <path d="M160 36.500a74 74 0 0 1 0 127 74 74 0 0 1 0-127z" {...accent} />
      <circle className={`${MOVE} lift:translate-x-2.5`} cx="122" cy="100" r="74" />
      <circle className={`${MOVE} lift:-translate-x-2.5`} cx="198" cy="100" r="74" />
      <text x="84" y="118" fontSize="52" {...solid}>Σ</text>
      <text x="160" y="114" fontSize="38" {...onAccent}>=</text>
      <text x="236" y="117" fontSize="46" {...solid}>%</text>
    </>
  ),
  // Candles e tendência
  G3: (
    <>
      {[
        [58, 104, 46, 1],
        [106, 88, 54, 0],
        [154, 100, 40, 1],
        [202, 64, 56, 0],
        [250, 46, 58, 0],
      ].map(([x, y, h, down], i) => (
        <g key={x} className={`${MOVE} ${i % 2 ? "lift:-translate-y-2" : "lift:translate-y-1"}`}>
          <path d={`M${x} ${y - 16}v${h + 32}`} />
          <rect x={x - 13} y={y} width="26" height={h} rx="6" {...(down ? solid : { fill: "var(--tj-owl)" })} />
        </g>
      ))}
      <path d="M34 182h252" />
      <path d="m40 80 52-30 48 16 60-44h34M216 8l20 14-18 16" strokeWidth="7" />
    </>
  ),
  // Balança e folha
  G4: (
    <>
      <path d="M160 34v140M118 178h84" strokeWidth="8" />
      <circle cx="160" cy="28" r="11" {...accent} />
      <g className={`${MOVE} [transform-origin:160px_52px] lift:rotate-[5deg]`}>
        <path d="M66 62q94-22 188-10" strokeWidth="7" />
        <path d="m66 62-32 62M66 62l32 62M254 52l-32 62M254 52l32 62" />
        <path d="M28 124h76a38 32 0 0 1-76 0z" {...paper} />
        <path d="M216 114h76a38 32 0 0 1-76 0z" {...paper} />
        <path d="M240 108c-4-34 14-50 42-52 2 30-12 50-42 52z" {...accent} />
        <path d="M240 108c8-18 18-30 30-40" stroke="var(--tj-on-owl)" strokeWidth="4" />
        <circle cx="66" cy="104" r="16" {...solid} />
      </g>
    </>
  ),
};

export function ModuleArt({ code, className }: { code: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 320 200"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      textAnchor="middle"
      fontWeight="800"
      overflow="visible"
    >
      {ART[code]}
    </svg>
  );
}
