import { useEffect, useRef, useState } from "react";
import "./PlanetDetail.css";

export default function PlanetDetail({ planet, onBack }) {
  const [visible, setVisible] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  const handleBack = () => {
    setVisible(false);
    setTimeout(onBack, 500);
  };

  // Particle canvas behind detail planet
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let particles = [];

    canvas.width = 500;
    canvas.height = 500;

    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 130 + Math.random() * 100;
      particles.push({
        x: 250 + Math.cos(angle) * dist,
        y: 250 + Math.sin(angle) * dist,
        angle,
        dist,
        speed: 0.003 + Math.random() * 0.005,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.6 + 0.2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, 500, 500);
      particles.forEach((p) => {
        p.angle += p.speed;
        p.x = 250 + Math.cos(p.angle) * p.dist;
        p.y = 250 + Math.sin(p.angle) * p.dist;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${hexToRgb(planet.glow)}, ${p.opacity})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, [planet]);

  return (
    <div className={`detail-wrap ${visible ? "detail-visible" : ""}`}>
      {/* Back Button */}
      <button className="back-btn" onClick={handleBack}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>Solar System</span>
      </button>

      {/* Left: Planet Visualization */}
      <div className="detail-visual">
        <canvas ref={canvasRef} className="detail-particles" />
        <div className="detail-planet-container">
          {planet.rings && (
            <div className="detail-ring"
              style={{
                "--ring-color": planet.color,
                transform: planet.id === "uranus"
                  ? "translateX(-50%) translateY(-50%) rotateX(75deg)"
                  : "translateX(-50%) translateY(-50%) rotateX(68deg) rotateY(15deg)",
              }}
            />
          )}
          <div
            className="detail-planet"
            style={{
              background: planet.gradient,
              "--planet-glow": planet.glow,
              "--rot-dur": `${planet.rotationDuration * 3}s`,
            }}
          >
            {planet.stripes && <div className="detail-stripes" />}
            <div className="detail-shine" />
            <div className="detail-atmosphere" style={{ "--atm-color": planet.glow }} />
          </div>
        </div>

        {/* Planet title below */}
        <div className="detail-planet-title">
          <h1 className="detail-name" style={{ "--planet-color": planet.color }}>{planet.name}</h1>
          <p className="detail-subtitle">{planet.subtitle}</p>
        </div>
      </div>

      {/* Right: Info Panel */}
      <div className="detail-info">
        <div className="detail-scroll">
          <p className="detail-desc">{planet.description}</p>

          {/* Stats grid */}
          <div className="stats-grid">
            <StatCard label="Distance from Sun" value={planet.distance} icon="📡" color={planet.color} />
            <StatCard label="Diameter" value={planet.diameter} icon="⊙" color={planet.color} />
            <StatCard label="Mass" value={planet.mass} icon="⚖" color={planet.color} />
            <StatCard label="Gravity" value={planet.gravity} icon="↓" color={planet.color} />
            <StatCard label="Temperature" value={planet.temperature} icon="🌡" color={planet.color} />
            <StatCard label="Moons" value={planet.moons} icon="🌙" color={planet.color} />
            <StatCard label="Day Length" value={planet.dayLength} icon="⏱" color={planet.color} />
            <StatCard label="Year Length" value={planet.yearLength} icon="📅" color={planet.color} />
          </div>

          {/* Atmosphere */}
          <div className="detail-section">
            <h3 className="section-title">Atmosphere</h3>
            <p className="section-body">{planet.atmosphere}</p>
          </div>

          {/* Facts */}
          <div className="detail-section">
            <h3 className="section-title">Key Facts</h3>
            <ul className="facts-list">
              {planet.facts.map((f, i) => (
                <li key={i} className="fact-item" style={{ animationDelay: `${0.5 + i * 0.1}s` }}>
                  <span className="fact-bullet" style={{ color: planet.color }}>◆</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }) {
  return (
    <div className="stat-card" style={{ "--card-color": color }}>
      <span className="stat-icon">{icon}</span>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "0, 212, 255";
}