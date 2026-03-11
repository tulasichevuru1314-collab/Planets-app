 import { useState, useEffect } from "react";
import SolarSystem from "./components/SolarSystem";
import PlanetDetail from "./components/PlanetDetail";
import Loader from "./components/Loader";
import StarField from "./components/StarField";
import "./App.css";

export default function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app">
      <StarField />
      {loading ? (
        <Loader />
      ) : selectedPlanet ? (
        <PlanetDetail planet={selectedPlanet} onBack={() => setSelectedPlanet(null)} />
      ) : (
        <SolarSystem onSelect={setSelectedPlanet} />
      )}
    </div>
  );
}