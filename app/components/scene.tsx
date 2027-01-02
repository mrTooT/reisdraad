/** Getekend landschap per bestemming: ochtendlicht met inktlijnen. Versiering, dus verborgen voor schermlezers. */
export function Scene({ id, className }: { id: string; className?: string }) {
  const sky = `sky-${id}`;
  const fog = `fog-${id}`;
  const water = `water-${id}`;
  const sun = `sun-${id}`;
  return (
    <svg
      aria-hidden
      className={className}
      viewBox="0 0 800 460"
      preserveAspectRatio="xMidYMid slice"
      stroke="#12303a"
      strokeWidth="5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id={sky} x2="0" y2="1">
          <stop stopColor="#8fb9c3" />
          <stop offset=".42" stopColor="#f6d6b4" />
          <stop offset=".75" stopColor="#f2a27c" />
        </linearGradient>
        <linearGradient id={fog} x2="0" y2="1">
          <stop stopColor="#f9dcc0" stopOpacity="0" />
          <stop offset="1" stopColor="#f9dcc0" stopOpacity=".85" />
        </linearGradient>
        <linearGradient id={water} x2="0" y2="1">
          <stop stopColor="#e39a7d" />
          <stop offset=".6" stopColor="#4d7a80" />
        </linearGradient>
        <radialGradient id={sun}>
          <stop stopColor="#fff3d6" />
          <stop offset="1" stopColor="#ffe2b4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="460" fill={`url(#${sky})`} stroke="none" />
      {(scenes[id] ?? scenes.vietnam!)({ fog: `url(#${fog})`, water: `url(#${water})`, sun: `url(#${sun})` })}
    </svg>
  );
}

interface Paint {
  fog: string;
  water: string;
  sun: string;
}

function Sun({ x, y, paint }: { x: number; y: number; paint: Paint }) {
  return (
    <>
      <circle cx={x} cy={y} r="190" fill={paint.sun} stroke="none" />
      <circle cx={x} cy={y} r="52" fill="#fff3d6" />
    </>
  );
}

/** Steile kalkrots met een schaduwkant. */
function Karst({ x, w, h, base, fill, shadow }: { x: number; w: number; h: number; base: number; fill: string; shadow: string }) {
  const top = base - h;
  return (
    <>
      <path
        fill={fill}
        d={`M${x} ${base}C${x + w * 0.06} ${base - h * 0.7} ${x + w * 0.24} ${top} ${x + w * 0.47} ${top}S${x + w * 0.9} ${base - h * 0.62} ${x + w} ${base}Z`}
      />
      <path
        fill={shadow}
        stroke="none"
        d={`M${x + w * 0.5} ${top + 4}C${x + w * 0.74} ${top + 4} ${x + w * 0.88} ${base - h * 0.62} ${x + w - 4} ${base - 3}H${x + w * 0.6}C${x + w * 0.74} ${base - h * 0.3} ${x + w * 0.46} ${base - h * 0.55} ${x + w * 0.5} ${top + 4}Z`}
      />
      <path
        fill="none"
        strokeWidth="3"
        d={`M${x + w * 0.3} ${base - h * 0.66}q${w * 0.05} ${h * 0.1} 0 ${h * 0.2}M${x + w * 0.42} ${base - h * 0.42}q${w * 0.05} ${h * 0.09} 0 ${h * 0.18}`}
      />
    </>
  );
}

const scenes: Record<string, (paint: Paint) => React.ReactNode> = {
  vietnam: (paint) => (
    <>
      <Sun x={470} y={170} paint={paint} />
      <Karst x={250} w={150} h={150} base={318} fill="#e0a78f" shadow="#c98a78" />
      <Karst x={500} w={170} h={190} base={318} fill="#e0a78f" shadow="#c98a78" />
      <Karst x={385} w={120} h={100} base={318} fill="#e0a78f" shadow="#c98a78" />
      <rect y="190" width="800" height="130" fill={paint.fog} stroke="none" />
      <Karst x={90} w={210} h={250} base={322} fill="#7d9a9c" shadow="#5d7d82" />
      <Karst x={620} w={230} h={270} base={322} fill="#7d9a9c" shadow="#5d7d82" />
      <rect x="-10" y="320" width="820" height="160" fill={paint.water} />
      <path
        fill="none"
        stroke="#fff3d6"
        strokeWidth="6"
        d="M430 342h92M452 360h60M440 378h40M150 372h70M176 388h46M640 364h80M668 382h44"
      />
      <g transform="translate(330 362)">
        <path fill="#b5482f" d="M0 22C40 46 168 46 214 12C168 30 42 32 0 22Z" />
        <path fill="#12303a" d="M122 28V2q0-12 12-12t12 12v24z" />
        <path fill="#ffd9ae" d="M104-6L134-32L164-6Z" />
        <path fill="none" d="M146 6L184 62" />
      </g>
      <Karst x={-90} w={190} h={330} base={470} fill="#2f5660" shadow="#21414a" />
    </>
  ),
  colombia: (paint) => (
    <>
      <Sun x={250} y={165} paint={paint} />
      <path fill="#e0a78f" d="M-10 300L90 190 190 250 330 140 470 260 580 180 700 250 810 170V400H-10Z" />
      <path fill="#fff3d6" d="M330 140L286 176 312 184 330 172 352 188 376 180Z" />
      <rect y="180" width="800" height="150" fill={paint.fog} stroke="none" />
      <path fill="#7fa08c" d="M-10 340C90 250 210 262 320 320S560 270 810 300V480H-10Z" />
      <path fill="none" strokeWidth="3" d="M60 330q60-34 130-24M90 350q60-26 130-14M560 318q90-24 190-8M590 338q80-16 170-4" />
      <path fill="#4b7c66" d="M-10 400C150 330 330 350 450 400S700 360 810 380V480H-10Z" />
      {[
        [96, 400, 250],
        [176, 388, 300],
        [560, 404, 320],
        [650, 392, 270],
        [724, 396, 210],
      ].map(([x, y, h]) => (
        <WaxPalm key={x} x={x!} y={y!} h={h!} />
      ))}
      <g transform="translate(330 352)">
        <path fill="#fff3d6" d="M0 20H120V76H0Z" />
        <path fill="#e2603f" d="M-16 22L16-14H104L136 22Z" />
        <path fill="#2b6f7f" d="M48 36H74V76H48Z" />
        <path fill="#ffb24d" d="M12 36H34V56H12ZM88 36H110V56H88Z" />
      </g>
      <path fill="#2f5b4b" d="M-10 440q28-24 56 0 28-26 56 0 28-22 56 0 28-26 56 0 28-22 56 0 28-26 56 0 28-22 56 0 28-26 56 0 28-22 56 0 28-26 56 0 28-22 56 0 28-26 56 0 28-22 56 0 28-26 56 0V480H-10Z" />
    </>
  ),
  japan: (paint) => (
    <>
      <Sun x={590} y={140} paint={paint} />
      <path fill="#7d9a9c" d="M40 330C190 290 280 150 336 78Q362 64 392 78C450 150 540 290 700 330Z" />
      <path fill="#5d7d82" stroke="none" d="M384 80C446 152 536 288 690 327H470C470 240 420 160 384 80Z" />
      <path fill="#fff8ea" d="M336 78Q362 64 392 78C408 98 424 122 442 146L414 138 396 168 370 136 344 172 322 140 288 146C306 122 322 96 336 78Z" />
      <rect y="200" width="800" height="130" fill={paint.fog} stroke="none" />
      <path fill="#4d7a80" d="M-10 330C60 286 130 300 210 330ZM560 330C640 280 730 286 810 318V340H560Z" />
      <rect x="-10" y="328" width="820" height="160" fill={paint.water} />
      <path fill="none" stroke="#fff3d6" strokeWidth="6" d="M540 352h110M566 370h70M300 356h80M320 374h44" />
      <g fill="#e2603f">
        <path d="M112 206H132V416H112ZM232 206H252V416H232Z" />
        <path d="M100 236H264V254H100Z" />
        <path fill="#12303a" d="M70 176Q182 200 294 176L288 206Q182 220 76 206Z" />
        <path d="M172 206H192V236H172Z" />
      </g>
      <path fill="none" stroke="#fff3d6" strokeWidth="5" d="M96 418h52M216 418h52" />
      {[650, 716, 780].map((x, index) => (
        <g key={x} transform={`translate(${x} ${430 + (index % 2) * 14})`}>
          <path fill="#2f5b4b" d="M0-170L36-112H18L52-58H26L64 0H-64L-26-58H-52L-18-112H-36Z" />
          <path fill="#7a4a2b" d="M-8 0H8V30H-8Z" />
        </g>
      ))}
      <path fill="#21414a" d="M540 440C620 410 720 420 810 430V480H520Z" />
    </>
  ),
};

function WaxPalm({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill="#fff3d6" d={`M-5 10L-3 ${-h}H4L6 10Z`} strokeWidth="4" />
      <g transform={`translate(0 ${-h})`} fill="#2f5b4b" strokeWidth="4">
        <path d="M0 0Q-34-34-60-2Q-28-8 0 0ZM0 0Q34-34 60-2Q28-8 0 0Z" />
        <path d="M0 0Q-44-6-46 32Q-26 6 0 0ZM0 0Q44-6 46 32Q26 6 0 0Z" />
        <path d="M0 0Q-20-44 6-58Q14-28 0 0Z" />
      </g>
    </g>
  );
}
