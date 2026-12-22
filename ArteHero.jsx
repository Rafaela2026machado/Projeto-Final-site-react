// Posições dos enfeites ao redor do copo (x e y em %, tamanho em px)
const CEREJAS = [
  { x: "4%", y: "20%", tam: 64, giro: -12 },
  { x: "82%", y: "56%", tam: 54, giro: 14 },
  { x: "12%", y: "68%", tam: 44, giro: 8 },
];

const BRILHOS = [
  { x: "22%", y: "8%", tam: 26 },
  { x: "84%", y: "14%", tam: 20 },
  { x: "74%", y: "86%", tam: 24 },
];

const PEROLAS = [
  [34, 188], [52, 190], [70, 188], [87, 187],
  [43, 174], [61, 175], [79, 173],
];

const GELOS = [
  { x: 22, y: 42, giro: 0 },
  { x: 62, y: 48, giro: 10 },
];

function Copo() {
  return (
    <svg className="copo" viewBox="0 0 120 210" aria-hidden="true">
      <defs>
        <linearGradient id="cha" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff1f6" />
          <stop offset="1" stopColor="#f48aaa" />
        </linearGradient>
      </defs>

      <path
        d="M14 34 L106 34 L96 196 Q95 204 87 204 L33 204 Q25 204 24 196 Z"
        fill="url(#cha)"
        stroke="#fff"
        strokeWidth="2"
      />
      <path
        d="M26 36 C24 80 34 100 30 150 M60 36 C58 70 66 90 62 130 M92 36 C90 70 98 100 90 140"
        stroke="#e94f83"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity=".55"
      />

      {GELOS.map((gelo) => (
        <rect
          key={gelo.x}
          x={gelo.x}
          y={gelo.y}
          width="28"
          height="26"
          rx="6"
          fill="#fff"
          fillOpacity=".7"
          stroke="#fff"
          transform={`rotate(${gelo.giro} ${gelo.x + 14} ${gelo.y + 13})`}
        />
      ))}

      {PEROLAS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="#3a1a26" />
      ))}

      <rect x="8" y="24" width="104" height="12" rx="6" fill="#fff" stroke="#f1c9d8" />
      <line x1="80" y1="-6" x2="62" y2="140" stroke="#812c4c" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

function Cereja() {
  return (
    <svg viewBox="0 0 60 80" aria-hidden="true">
      <path d="M30 30 C30 14 38 6 52 4" stroke="#5c8a4a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M52 4 C44 2 38 6 36 12 C44 14 50 10 52 4 Z" fill="#6fa356" />
      <circle cx="30" cy="52" r="22" fill="#d6284f" />
      <circle cx="22" cy="44" r="6" fill="#fff" opacity=".35" />
    </svg>
  );
}

function Brilho() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M10 0 C11 6 14 9 20 10 C14 11 11 14 10 20 C9 14 6 11 0 10 C6 9 9 6 10 0 Z"
        fill="#fff"
      />
    </svg>
  );
}

function ArteHero() {
  return (
    <div className="arte" role="img" aria-label="Copo de bubble tea cercado de cerejas">
      <div className="arte-arco">
        <Copo />
      </div>

      {CEREJAS.map((c) => (
        <span
          key={c.x}
          className="enfeite"
          style={{ "--x": c.x, "--y": c.y, "--tam": `${c.tam}px`, "--giro": `${c.giro}deg` }}
        >
          <Cereja />
        </span>
      ))}

      {BRILHOS.map((b) => (
        <span
          key={b.x}
          className="enfeite"
          style={{ "--x": b.x, "--y": b.y, "--tam": `${b.tam}px`, "--giro": "0deg" }}
        >
          <Brilho />
        </span>
      ))}
    </div>
  );
}

export default ArteHero;