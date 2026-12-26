// Illustrated night city, drawn in isometric projection. Decorative: it is not a map of a real place.
type Point = readonly [x: number, y: number];
type Building = { left: string; right: string; roof: string; gold: string; ice: string };

const UNIT = 33;
const SIZE = 19; // the city is SIZE × SIZE units
const ROADS = [4, 9.5, 15];
const CENTRE = 9.5;

/** City position (and height) to a point in the drawing. */
const at = (x: number, y: number, z = 0): Point => [
  +(700 + (x - y) * UNIT).toFixed(1),
  +(130 + (x + y) * UNIT * 0.52 - z).toFixed(1),
];
const shape = (...points: Point[]) => `M${points.map((p) => p.join(" ")).join("L")}Z`;
const line = (...points: Point[]) => `M${points.map((p) => p.join(" ")).join("L")}`;

function buildCity(): Building[] {
  // Fixed seed, so the city is the same on the server, in the browser and on every visit
  let seed = 9;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const width = 1.25;
  const onRoad = (v: number) => ROADS.some((r) => v < r + 0.45 && v + width > r - 0.45);
  const plots: [number, number][] = [];
  for (let x = 0; x < SIZE; x += 1.7) for (let y = 0; y < SIZE; y += 1.7) plots.push([x, y]);
  plots.sort((a, b) => a[0] + a[1] - b[0] - b[1]); // back to front

  const city: Building[] = [];
  for (const [x, y] of plots) {
    const atVenue = Math.abs(x - 9) < 2.6 && Math.abs(y - 9) < 2.6;
    if (onRoad(x) || onRoad(y) || atVenue) continue;
    // Keep buildings low in front of the venue so they do not hide it
    const inFront = x + y > 17 && x + y < 27 && Math.abs(x - y) < 5;
    const height = inFront ? 14 + random() * 18 : 18 + random() * random() * 105;
    const [x2, y2] = [x + width, y + width];

    let gold = "";
    let ice = "";
    for (let z = 8; z < height - 6; z += 11) {
      for (let k = 0; k < 3; k++) {
        if (random() > 0.5) continue;
        const wx = x + 0.2 + k * 0.34;
        const pane = shape(at(wx, y2, z), at(wx + 0.18, y2, z), at(wx + 0.18, y2, z + 5), at(wx, y2, z + 5));
        if (random() > 0.35) gold += pane;
        else ice += pane;
      }
    }
    city.push({
      left: shape(at(x, y2), at(x2, y2), at(x2, y2, height), at(x, y2, height)),
      right: shape(at(x2, y2), at(x2, y), at(x2, y, height), at(x2, y2, height)),
      roof: shape(at(x, y, height), at(x2, y, height), at(x2, y2, height), at(x, y2, height)),
      gold,
      ice,
    });
  }
  return city;
}

const CITY = buildCity();
const [E0, E1] = [-0.5, SIZE + 0.5];
const GROUND = shape(at(E0, E0), at(E1, E0), at(E1, E1), at(E0, E1));
const STREETS = ROADS.map((r) => line(at(r, E0), at(r, E1)) + line(at(E0, r), at(E1, r))).join("");
const ROUTE = line(at(E1, 15), at(CENTRE, 15), at(CENTRE, CENTRE));
const [VX, VY] = at(CENTRE, CENTRE);
const PIN = "M0-156C-34-156-58-131-58-100-58-58 0 0 0 0S58-58 58-100C58-131 34-156 0-156Z";

export function CityMap() {
  return (
    <div aria-hidden className="city">
      <svg viewBox="0 0 1400 830">
        <defs>
          <linearGradient id="city-beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ffc42e" stopOpacity=".75" />
            <stop offset="1" stopColor="#ffc42e" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="city-glow">
            <stop offset="0" stopColor="#ffc42e" stopOpacity=".9" />
            <stop offset="1" stopColor="#ffc42e" stopOpacity="0" />
          </radialGradient>
          <filter id="city-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <path d={GROUND} className="city-ground" fill="#0b0b46" stroke="#5a66ff" strokeWidth="1.5" />
        <g fill="none" strokeLinejoin="round">
          <path d={STREETS} className="city-street-glow" stroke="#6f86ff" strokeWidth="16" opacity=".35" filter="url(#city-blur)" />
          <path d={STREETS} className="city-street" stroke="#c9d4ff" strokeWidth="3" />
          <path d={ROUTE} stroke="#ffc42e" strokeWidth="15" opacity=".8" filter="url(#city-blur)" />
          <path d={ROUTE} className="city-route" stroke="#ffc42e" strokeWidth="6" />
        </g>
        {CITY.map(({ left, right, roof, gold, ice }) => (
          <g key={roof}>
            <path d={left} className="city-left" fill="#1a1a7c" />
            <path d={right} className="city-right" fill="#111157" />
            <path d={roof} className="city-roof" fill="#3d3dd4" stroke="#8d9bff" strokeWidth=".8" />
            {gold && <path d={gold} className="city-window" fill="#ffd97a" />}
            {ice && <path d={ice} fill="#b9c6ff" />}
          </g>
        ))}
        <ellipse cx={VX} cy={VY} rx="150" ry="80" fill="url(#city-glow)" opacity=".55" />
        <path
          d={`M${VX - 28} ${VY}H${VX + 28}L${VX + 62} ${VY - 430}H${VX - 62}Z`}
          fill="url(#city-beam)"
          opacity=".7"
        />
      </svg>

      {/* Moving parts sit in their own layer, so the city is drawn only once */}
      <svg viewBox="0 0 1400 830">
        <defs>
          <linearGradient id="city-pin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff3b8" />
            <stop offset=".5" stopColor="#ffc42e" />
            <stop offset="1" stopColor="#d98800" />
          </linearGradient>
        </defs>
        <path d={ROUTE} pathLength={100} className="city-traffic" />
        <g transform={`translate(${VX} ${VY})`}>
          <ellipse rx="34" ry="18" fill="#ffc42e" opacity=".9" />
          <ellipse rx="90" ry="47" className="city-ring" />
          <ellipse rx="90" ry="47" className="city-ring city-ring-late" />
          <g transform="translate(0 -22) scale(1.15)">
            <g className="city-pin">
              <path d={PIN} fill="url(#city-pin)" stroke="#fff6cf" strokeWidth="2" />
              <circle cy="-101" r="42" fill="#fff" />
              <g fill="none" stroke="#1d1d86" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
                <path d="M-30-104 0-118 30-104 0-90Z" fill="#1d1d86" />
                <path d="M-17-95V-81Q0-72 17-81V-95M30-104V-84" />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
