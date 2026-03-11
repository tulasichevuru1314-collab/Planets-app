import "./Loader.css";

export default function Loader() {
  return (
    <div className="loader-wrap">
      <div className="loader-orbit">
        <div className="loader-sun" />
        <div className="loader-planet loader-p1" />
        <div className="loader-planet loader-p2" />
        <div className="loader-planet loader-p3" />
      </div>
      <div className="loader-title">
        <span>S</span><span>O</span><span>L</span><span>A</span><span>R</span>
        <span>&nbsp;</span>
        <span>E</span><span>X</span><span>P</span><span>L</span><span>O</span><span>R</span><span>E</span><span>R</span>
      </div>
      <p className="loader-sub">Initializing stellar cartography...</p>
    </div>
  );
}