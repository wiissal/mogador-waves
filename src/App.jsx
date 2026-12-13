import { useState } from "react";
import Intro from "./sections/Intro";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Schedule from "./sections/Schedule";
import Camps from "./sections/Camps";
import Navbar from "./components/Navbar";
import SpotsOverlay from "./components/SpotsOverlay";
import Footer from "./components/Footer";

function App() {
  // null = still on the intro; object = the circle the user clicked
  const [reveal, setReveal] = useState(null);
  const [revealDone, setRevealDone] = useState(false);
  const [spotsOpen, setSpotsOpen] = useState(false);

  return (
    <>
      {revealDone && <Navbar onOpenSpots={() => setSpotsOpen(true)} />}

      <main>
        {!revealDone && <Intro onPlay={setReveal} />}

        {reveal && (
          <>
            <Hero
              reveal={reveal}
              revealing={!revealDone}
              onRevealDone={() => setRevealDone(true)}
            />
            {revealDone && (
              <>
                <About />
                <Schedule />
                <Camps />
              </>
            )}
          </>
        )}
      </main>
      {revealDone && <Footer />}
      <SpotsOverlay open={spotsOpen} onClose={() => setSpotsOpen(false)} />
    </>
  );
}

export default App;
