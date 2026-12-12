import { getTheme, type SiteTheme } from "@/lib/theme";

function bits(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const drift = (i % 2 === 0 ? 1 : -1) * (16 + (i % 5) * 12);
    return {
      i,
      left: ((i * 47) % 1000) / 10,
      delay: -((i * 0.41) % 12),
      duration: 8 + (i % 8) + (i % 3) * 0.6,
      size: 7 + (i % 6) * 2,
      drift,
      kind: i % 3 === 0 ? "dao" : "mai",
    };
  });
}

function Santa() {
  return (
    <svg className="santa" viewBox="0 0 120 150" aria-hidden>
      <ellipse cx="60" cy="142" rx="28" ry="6" fill="rgba(0,0,0,.25)" />
      <path d="M38 78h44v28c0 10-10 18-22 18s-22-8-22-18z" fill="#c62828" />
      <path d="M34 78h52c4 0 6 4 4 8l-8 6H38l-8-6c-2-4 0-8 4-8z" fill="#1b1b1b" />
      <rect x="52" y="74" width="16" height="10" rx="2" fill="#f5d76e" />
      <circle cx="60" cy="58" r="22" fill="#f3c7a5" />
      <path d="M40 62c6 16 34 16 40 0 2 18-8 28-20 28S38 80 40 62z" fill="#fff" />
      <circle cx="52" cy="54" r="2.2" fill="#2b2b2b" />
      <circle cx="68" cy="54" r="2.2" fill="#2b2b2b" />
      <path d="M56 60h8l-4 4z" fill="#e57373" />
      <path d="M34 46c8-28 44-28 52 2-16-6-36-6-52-2z" fill="#c62828" />
      <path d="M34 46c10 4 42 4 52-2-2 6-48 8-52 2z" fill="#fff" />
      <circle cx="88" cy="28" r="8" fill="#fff" />
      <path d="M78 96c8 2 22 8 24 18 8-2 16 2 16 8H86c0-10-2-20-8-26z" fill="#6d4c41" />
      <circle cx="46" cy="108" r="5" fill="#2e7d32" />
    </svg>
  );
}

function Branches() {
  return (
    <>
      <svg className="branch branch-mai" viewBox="0 0 220 120" aria-hidden>
        <path d="M10 20 C70 30 90 70 200 100" fill="none" stroke="#6b3e22" strokeWidth="4" />
        <path d="M70 36 C60 70 90 78 96 60" fill="none" stroke="#6b3e22" strokeWidth="3" />
        <Flower cx="48" cy="28" fill="#ffd54a" />
        <Flower cx="92" cy="48" fill="#ffe082" />
        <Flower cx="128" cy="70" fill="#ffca28" />
        <Flower cx="168" cy="88" fill="#ffd54a" />
      </svg>
      <svg className="branch branch-dao" viewBox="0 0 220 120" aria-hidden>
        <path d="M210 16 C150 36 120 64 16 104" fill="none" stroke="#6b3e22" strokeWidth="4" />
        <path d="M150 40 C168 72 132 80 124 58" fill="none" stroke="#6b3e22" strokeWidth="3" />
        <Flower cx="176" cy="26" fill="#ff8fb8" />
        <Flower cx="132" cy="50" fill="#ffb3cb" />
        <Flower cx="96" cy="72" fill="#ff7aa2" />
        <Flower cx="52" cy="90" fill="#ff8fb8" />
      </svg>
    </>
  );
}

function Flower({ cx, cy, fill }: { cx: number; cy: number; fill: string }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-8"
          rx="4.2"
          ry="7"
          fill={fill}
          transform={`rotate(${deg})`}
        />
      ))}
      <circle r="3.2" fill="#f57f17" />
    </g>
  );
}

export function SeasonLayer() {
  const theme = getTheme();
  if (!theme) return null;
  return (
    <>
      <div className={`season season-${theme}`} aria-hidden>
        {bits(theme === "noel" ? 42 : 32).map((bit) => (
          <i
            key={bit.i}
            className={theme === "noel" ? "flake" : `petal petal-${bit.kind}`}
            style={{
              left: `${bit.left}%`,
              animationDelay: `${bit.delay}s`,
              animationDuration: `${bit.duration}s`,
              ["--drift" as string]: `${bit.drift}px`,
              ...(theme === "noel"
                ? { fontSize: bit.size + 8 }
                : { width: bit.size, height: bit.size * 0.72 }),
            }}
          />
        ))}
      </div>
      {theme === "noel" ? <Santa /> : <Branches />}
    </>
  );
}

export function themeNotice(theme: SiteTheme | null): string | null {
  if (theme === "noel") return "Mùa Giáng sinh — chúc bạn một Noel an lành.";
  if (theme === "tet") return "Mùa Tết — chúc năm mới an khang, vạn sự như ý.";
  return null;
}
