import type { Answers, Focus } from "./questions";

const flakes = Array.from({ length: 34 }, (_, index) => ({
  x: (index * 73) % 800,
  rest: 60 + ((index * 137) % 560),
  size: 2.5 + (index % 4),
  delay: -((index * 1.7) % 9),
  duration: 7 + (index % 5),
}));

/** Lucht per klimaat, van boven naar de horizon. "none" staat er altijd onder. */
const skies = {
  none: ["#8fb9c3", "#f6d6b4", "#f2a27c"],
  snow: ["#6f9db3", "#cfe0e4", "#f6d6c4"],
  mild: ["#9fcabf", "#f4e3b6", "#f3bd8c"],
};

/** Versiering: laat zien wat je hebt gekozen. De antwoorden zelf staan ook in tekst op de pagina. */
export function Landscape({ answers, done }: { answers: Answers; done: boolean }) {
  const { climate, pace, focus, budget, month, weeks } = answers;
  const has = (value: boolean) => (value ? "layer is-on" : "layer");
  const wants = (wish: Focus) => Array.isArray(focus) && focus.includes(wish);
  const beach = wants("beach");

  return (
    <svg
      aria-hidden
      className="landscape"
      data-climate={climate ?? "none"}
      data-done={done || undefined}
      viewBox="0 0 800 700"
      preserveAspectRatio="xMidYMax slice"
      stroke="#12303a"
      strokeWidth="5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        {Object.entries(skies).map(([name, colors]) => (
          <linearGradient key={name} id={`quiz-sky-${name}`} x2="0" y2="1">
            {colors.map((color, index) => (
              <stop key={color} offset={[0, 0.34, 0.62][index]} stopColor={color} />
            ))}
          </linearGradient>
        ))}
        <linearGradient id="quiz-fog" x2="0" y2="1">
          <stop stopColor="#f9dcc0" stopOpacity="0" />
          <stop offset="1" stopColor="#f9dcc0" stopOpacity=".8" />
        </linearGradient>
        <radialGradient id="quiz-glow">
          <stop stopColor="#fff3d6" />
          <stop offset="1" stopColor="#ffe2b4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="none">
        {Object.keys(skies).map((name) => (
          <rect
            key={name}
            className={`sky sky-${name}`}
            width="800"
            height="700"
            fill={`url(#quiz-sky-${name})`}
          />
        ))}
      </g>
      <g className="sun">
        <circle cx="570" cy="200" r="210" fill="url(#quiz-glow)" stroke="none" />
        <circle cx="570" cy="200" r="66" fill="#fff3d6" />
      </g>

      <g
        className={has(month !== undefined)}
        fill="none"
        stroke="#12303a"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <g transform="translate(30 105)">
          <g className="birds">
            <path d="M140 150q14-16 26 0q12-16 26 0" />
            <path d="M210 190q11-13 21 0q10-13 21 0" />
            <path d="M120 215q10-11 18 0q9-11 18 0" />
          </g>
        </g>
      </g>

      <path
        className="ridge-back"
        d="M-10 470L130 300l90 100 150-210 130 180 90-90 220 220v260H-10z"
      />
      <path
        className="shade"
        d="M370 190l130 180-70 120-40-120zM130 300l90 100-50 90-20-90zM590 280l220 220-130-20-60-90z"
      />
      <g className={has(climate === "snow")} fill="#fff">
        <path d="M370 190l-58 81 26-10 20 22 22-20 24 18 18-24z" />
        <path d="M130 300l-42 55 24-8 16 16 20-16 24 8z" />
        <path d="M590 280l-36 36 22-2 14 14 18-14 24 4z" />
      </g>

      <rect y="330" width="800" height="190" fill="url(#quiz-fog)" stroke="none" />
      <path
        className="ridge-front"
        d="M-10 548L160 420l130 90 170-130 150 130 90-50 110 76v170H-10z"
      />
      <path
        className="contour"
        d="M80 560q84-92 164 0M116 566q48-58 96 0M370 540q92-120 176 0M402 548q58-78 114 0M434 556q26-38 52 0M640 556q66-58 130 0"
      />
      <g className={has(weeks !== undefined)}>
        <g transform="translate(-75 125)">
          <g className="balloon">
            <path
              d="M330 150a58 58 0 0 1 116 0c0 38-34 58-44 84h-28c-10-26-44-46-44-84z"
              fill="#e2603f"
            />
            <path
              d="M366 150c0-34 10-58 22-58s22 24 22 58c0 38-10 60-14 84h-16c-4-24-14-46-14-84z"
              fill="#ffc370"
            />
            <path d="M376 236l4 22m20-22l-4 22" stroke="#12303a" strokeWidth="3" />
            <rect x="376" y="256" width="24" height="18" rx="4" fill="#7a4a2b" />
          </g>
        </g>
      </g>
      <g className={has(pace === "active")}>
        <path
          d="M120 640C230 600 200 540 300 520S400 440 458 384"
          fill="none"
          stroke="#e2603f"
          strokeWidth="8"
          strokeDasharray="1 17"
        />
        <path
          d="M458 384v-44l34 13-34 13"
          fill="#e2603f"
          stroke="#12303a"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <g className="hiker">
          <circle cy="-34" r="9" fill="#12303a" />
          <path
            d="M0-25v18l-8 15M0-7l9 14M1-19l13 8v20"
            fill="none"
            stroke="#12303a"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="-13" y="-25" width="10" height="17" rx="4" fill="#e2603f" />
        </g>
      </g>

      <g className={has(wants("cities"))} fill="#fffaf2">
        <path d="M506 600V470h50v130zM560 600V420h56v180zM620 600V496h48v104zM672 600V442h52v158zM728 600V484h54v116z" />
        <path d="M588 420v-34" />
        <path
          stroke="none"
          fill="#ffc370"
          d="M518 486h10v14h-10zM536 486h10v14h-10zM518 514h10v14h-10zM574 438h10v14h-10zM594 438h10v14h-10zM574 466h10v14h-10zM594 466h10v14h-10zM634 512h10v14h-10zM686 460h10v14h-10zM704 460h10v14h-10zM686 488h10v14h-10zM704 488h10v14h-10zM742 502h10v14h-10zM760 502h10v14h-10z"
        />
      </g>
      <g className={has(wants("wildlife"))}>
        <path d="M820 356Q740 344 636 366" fill="none" stroke="#7a4a2b" strokeWidth="12" />
        <path
          d="M652 362q-26 2-34 22q26 2 34-22zM780 350q10-30 36-28q-6 26-36 28z"
          fill="#3f7561"
        />
        <path d="M748 300q10 46-10 92l-18-4q6-40 2-74z" fill="#12303a" />
        <path d="M690 290q0-40 34-40q34 2 32 52q-2 46-32 50q-34-10-34-62z" fill="#12303a" />
        <path
          d="M692 292q0-26 18-28q16 8 12 30q-4 18-20 20q-10-6-10-22z"
          fill="#fffaf2"
          stroke="none"
        />
        <path d="M698 264q-46-20-76 18q-4 12 4 16q34-16 70-10z" fill="#ffc370" />
        <path d="M640 268q-14 8-18 18q-4 12 4 16q10-6 20-8z" fill="#e2603f" stroke="none" />
        <circle cx="712" cy="276" r="5" fill="#12303a" stroke="none" />
      </g>
      <path className="ground" d="M-10 600q200-50 410-10t410-20v180H-10z" />

      <g className={has(wants("nature"))} fill="#3f7561">
        {[540, 610, 690, 750].map((x, index) => (
          <g
            key={x}
            transform={`translate(${x} ${600 - (index % 2) * 18}) scale(${1 + (index % 3) * 0.2})`}
          >
            <path d="M-5 0h10v-18h-10z" fill="#7a4a2b" />
            <path d="M0-120l34 54H18l26 42h-88l26-42h-16z" />
          </g>
        ))}
      </g>

      <g className={has(wants("culture"))}>
        <g transform="translate(556 478) scale(.86)" fill="#e2603f">
          <path d="M-14 0q74 22 148 0l-6 24H-8z" fill="#12303a" />
          <path d="M8 24h104v14H8zM2 62h116v13H2z" />
          <path d="M16 36h17v144H16zM87 36h17v144H87z" />
        </g>
      </g>
      <g className={has(beach)}>
        <path d="M-10 640q102-16 205 0t205 0 205 0 205 0v110H-10z" fill="#5fa3b3" />
        <path
          className="wave"
          d="M-100 652q50-12 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          opacity=".7"
        />
      </g>
      <g className={has(beach || pace === "relaxed" || climate === "sun")}>
        <Palm x={92} lean={-10} />
        <Palm x={262} lean={10} />
      </g>
      <g className={has(pace === "relaxed")}>
        <g className="hammock">
          <path d="M100 525q78 92 156 0" fill="none" stroke="#12303a" strokeWidth="3" />
          <path
            d="M116 540q62 74 124 0q-62 36-124 0z"
            fill="#ffc370"
            stroke="#12303a"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="146" cy="556" r="10" fill="#12303a" />
        </g>
      </g>

      <g className={has(budget === "low")}>
        <path d="M392 636l50-76 50 76z" fill="#ffc370" />
        <path d="M428 636l14-46 14 46z" fill="#12303a" />
      </g>
      <g className={has(budget === "middle" || budget === "high")}>
        <path d="M392 580h100v56H392z" fill="#fff" />
        <path d="M380 584l62-46 62 46z" fill="#e2603f" />
        <path d="M430 604h22v32h-22z" fill="#12303a" />
        <path d="M402 596h18v16h-18zM464 596h18v16h-18z" fill="#ffc370" />
      </g>
      <g className={has(budget === "high")}>
        <path d="M492 556h84v80h-84z" fill="#fff" />
        <path d="M484 548h100v12H484z" fill="#e2603f" />
        <path
          d="M502 572h26v20h-26zM540 572h26v20h-26zM502 604h26v20h-26zM540 604h26v20h-26z"
          fill="#ffc370"
        />
      </g>

      <g className={has(wants("food"))}>
        <g transform="translate(652 634) scale(0.72)">
          <g className="steam" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round">
            <path d="M-30-22q-14-18 0-34t0-34" />
            <path d="M2-22q-14-18 0-34t0-34" />
            <path d="M34-22q-14-18 0-34t0-34" />
          </g>
          <path
            d="M40-4L96-74M54-2L112-64"
            stroke="#7a4a2b"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <ellipse rx="86" ry="17" fill="#ffc370" />
          <path d="M-86 0a86 78 0 0 0 172 0q-86 34-172 0z" fill="#e2603f" />
          <path d="M-34 72h68v13h-68z" fill="#12303a" />
        </g>
      </g>

      <g className={has(climate === "snow")} fill="#fff">
        <path d="M-10 640q200-50 410-14t410-16v140H-10z" />
        {flakes.map(({ x, rest, size, delay, duration }) => (
          <circle
            key={x}
            className="flake"
            stroke="none"
            cx={x}
            r={size}
            style={{
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              transform: `translateY(${rest}px)`,
            }}
          />
        ))}
      </g>
    </svg>
  );
}

function Palm({ x, lean }: { x: number; lean: number }) {
  return (
    <g transform={`translate(${x} 640)`}>
      <g className="palm">
        <path d={`M-7 0Q${lean - 6}-80 ${lean}-150l10 2Q${lean + 8}-80 9 0z`} fill="#7a4a2b" />
        <g transform={`translate(${lean + 4} -150)`} fill="#3f7561">
          <path d="M0 0q-44-46-84-6q42-16 84 6z" />
          <path d="M0 0q44-46 84-6q-42-16-84 6z" />
          <path d="M0 0q-54-8-66 46q24-40 66-46z" />
          <path d="M0 0q54-8 66 46q-24-40-66-46z" />
          <path d="M0 0q-22-58 10-78q-14 38-10 78z" />
        </g>
      </g>
    </g>
  );
}
