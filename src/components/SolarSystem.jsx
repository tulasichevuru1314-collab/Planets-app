import { useState } from "react";
import { PLANETS } from "../data/planets";
import "./SolarSystem.css";

export default function SolarSystem({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="solar-wrap">
      {/* Header */}
      <header className="solar-header">
        <div className="solar-header-line" />
        <div className="solar-header-text">
          <span className="solar-header-eyebrow">NASA Solar System</span>
          <h1 className="solar-header-title">SOLAR EXPLORER</h1>
          <p className="solar-header-sub">Click any planet to explore its secrets</p>
        </div>
        <div className="solar-header-line" />
      </header>

      {/* Orrery */}
      <div className="orrery-container">
        <div className="orrery">
          {/* Sun */}
          <div className="sun-wrap">
            <div className="sun-corona" />
            <div className="sun-corona sun-corona-2" />
            <div className="sun">
              <div className="sun-surface" />
            </div>
            <div className="sun-label">SUN</div>
          </div>

          {/* Planets */}
          {PLANETS.map((planet, i) => (
            <div
              key={planet.id}
              className="orbit-track"
              style={{ "--orbit-r": `${planet.orbitRadius}px` }}
            >
              <div
                className="orbit-body"
                style={{
                  "--orbit-dur": `${planet.orbitDuration}s`,
                  "--orbit-delay": `${-i * (planet.orbitDuration / PLANETS.length)}s`,
                }}
              >
                <div
                  className={`planet-wrap ${hovered === planet.id ? "planet-hovered" : ""}`}
                  onClick={() => onSelect(planet)}
                  onMouseEnter={() => setHovered(planet.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{ "--planet-color": planet.color, "--planet-glow": planet.glow }}
                >
                  {planet.rings && (
                    <div className="planet-ring"
                      style={{
                        "--ring-color": planet.color,
                        transform: planet.id === "uranus" ? "rotateX(75deg)" : "rotateX(70deg) rotateY(20deg)",
                      }}
                    />
                  )}
                  <div
                    className="planet"
                    style={{
                      width: `${planet.size}px`,
                      height: `${planet.size}px`,
                      background: planet.gradient,
                      "--rot-dur": `${planet.rotationDuration}s`,
                    }}
                  >
                    {planet.stripes && (
                      <div className="planet-stripes" />
                    )}
                    <div className="planet-shine" />
                  </div>
                  <div className="planet-tooltip">
                    <span className="tooltip-name">{planet.name}</span>
                    <span className="tooltip-dist">{planet.distance}</span>
                  </div>
                  <div className="planet-label">{planet.name}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom planet quick list */}
      <div className="planet-list">
        {PLANETS.map((p) => (
          <button
            key={p.id}
            className={`planet-chip ${hovered === p.id ? "chip-hovered" : ""}`}
            onClick={() => onSelect(p)}
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
            style={{ "--chip-color": p.color }}
          >
            <span className="chip-dot" style={{ background: p.gradient, width: 14, height: 14, borderRadius: "50%", display: "inline-block" }} />
            <span>{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}