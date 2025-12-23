import Hero3D from "./Hero3D";
export default function App() {
  return (
    <>
      {/* 3D BACKGROUND */}
      <Hero3D />

      {/* NAV */}
      <nav>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Pebbles</a>
        <a href="#">Team</a>
      </nav>

      {/* HERO TEXT */}
      <div className="hero-text">
        <h1>PEBBLES</h1>
        <p>‘A RIPPLE IN THE SEA OF SCIENCE’</p>
      </div>
    </>
  );
}
