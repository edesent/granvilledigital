const towns = [
  { name: "Stovall", x: 133, y: 48 },
  { name: "Oxford", x: 220, y: 126, primary: true },
  { name: "Stem", x: 156, y: 226 },
  { name: "Butner", x: 248, y: 276 },
  { name: "Creedmoor", x: 345, y: 244 },
];

export default function GranvilleMap() {
  return (
    <div className="map-visual" aria-label="Stylized network connecting Granville County's five municipalities">
      <div className="map-caption"><span className="live-dot" /> Granville County network concept</div>
      <svg viewBox="0 0 470 350" role="img" aria-labelledby="map-title map-desc">
        <title id="map-title">Granville County digital main street</title>
        <desc id="map-desc">A stylized network connecting Oxford, Butner, Creedmoor, Stem, and Stovall.</desc>
        <defs>
          <linearGradient id="county-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#17295d" />
            <stop offset="1" stopColor="#0d173b" />
          </linearGradient>
          <filter id="soft-glow"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>
        <path className="county-shape" d="M77 37 225 20l169 63 28 133-68 108-177 8L52 243 43 110Z" />
        <path className="map-road map-road-main" d="M111 57C147 100 189 104 220 126c42 30 12 84 28 150" />
        <path className="map-road" d="M220 126c28 41 80 67 125 118M220 126c-42 32-59 63-64 100" />
        <path className="map-road" d="M156 226c42 7 63 26 92 50M133 48c28 28 58 50 87 78" />
        {towns.map((town) => (
          <g key={town.name} transform={`translate(${town.x} ${town.y})`}>
            <circle className="town-glow" r={town.primary ? 20 : 14} />
            <circle className="town-ring" r={town.primary ? 10 : 7} />
            <circle className="town-core" r={town.primary ? 4 : 3} />
            <text x={town.name === "Creedmoor" ? -10 : 13} y={town.name === "Creedmoor" ? 27 : 4}>{town.name}</text>
          </g>
        ))}

      </svg>
      <div className="map-stat map-stat-left"><strong>5</strong><span>Granville towns</span></div>
      <div className="map-stat map-stat-right"><strong>1</strong><span>local network</span></div>
    </div>
  );
}
