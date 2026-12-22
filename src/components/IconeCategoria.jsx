function IconeCategoria({ tipo }) {
  if (tipo === "bubbleTea") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path
          d="M34 28 L66 28 L61 84 Q60 89 55 89 H45 Q40 89 39 84 Z"
          fill="#f6e7cf"
          stroke="#f48aaa"
          strokeWidth="3"
        />
        <rect x="30" y="23" width="40" height="8" rx="4" fill="#f48aaa" />
        <path
          d="M57 12 L51 65"
          stroke="#812c4c"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="45" cy="78" r="4" fill="#812c4c" />
        <circle cx="54" cy="82" r="4" fill="#812c4c" />
        <circle cx="59" cy="74" r="4" fill="#812c4c" />
      </svg>
    );
  }

  if (tipo === "mochi") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <ellipse cx="50" cy="75" rx="34" ry="9" fill="#f6c3d6" />
        <circle cx="35" cy="54" r="19" fill="#fff0f5" stroke="#f48aaa" strokeWidth="2" />
        <circle cx="64" cy="54" r="19" fill="#f6c3d6" stroke="#f48aaa" strokeWidth="2" />
        <circle cx="50" cy="35" r="18" fill="#fff0f5" stroke="#f48aaa" strokeWidth="2" />
        <circle cx="44" cy="31" r="3" fill="#ffffff" />
      </svg>
    );
  }

  if (tipo === "tacos") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path
          d="M18 62 Q22 30 50 28 Q78 30 82 62 L75 76 Q50 88 25 76 Z"
          fill="#e8b66f"
          stroke="#bd854b"
          strokeWidth="3"
        />
        <path
          d="M25 58 Q50 42 75 58"
          fill="none"
          stroke="#6fa356"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="38" cy="54" r="5" fill="#e94f83" />
        <circle cx="58" cy="50" r="5" fill="#f48aaa" />
        <circle cx="65" cy="61" r="4" fill="#812c4c" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M18 48 Q18 28 39 30 L70 34 Q83 38 79 55 L70 72 Q63 83 48 77 L25 65 Q16 60 18 48 Z"
        fill="#e8b66f"
        stroke="#bd854b"
        strokeWidth="3"
      />
      <path
        d="M27 43 Q48 35 72 45"
        fill="none"
        stroke="#f48aaa"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="38" cy="52" r="3" fill="#812c4c" />
      <circle cx="58" cy="57" r="3" fill="#812c4c" />
      <circle cx="68" cy="47" r="3" fill="#812c4c" />
      <circle cx="35" cy="64" r="3" fill="#812c4c" />
    </svg>
  );
}

export default IconeCategoria;
