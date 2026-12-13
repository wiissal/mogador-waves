import { useState } from "react";
import Intro from "./sections/Intro";
import Hero from "./sections/Hero";
import VideoReveal from "./components/VideoReveal";
import Navbar from "./components/Navbar";
import Schedule from "./sections/Schedule";
import About from "./sections/About";
import Camps from "./sections/Camps";
import SpotsOverlay from "./components/SpotsOverlay";

function App() {
  const [revealOrigin, setRevealOrigin] = useState(null);
  const [videoTime, setVideoTime] = useState(null);
  const [heroReady, setHeroReady] = useState(false);
  const [spotsOpen, setSpotsOpen] = useState(false);

  const showSite = videoTime !== null;
function handleRevealComplete(time) {
  setVideoTime(time);
  // Safety net: never keep the reveal on screen longer than 1.5s
  setTimeout(() => setHeroReady(true), 1500);
}
  return (
    <>
      {showSite && <Navbar onOpenSpots={() => setSpotsOpen(true)} />}

      <main>
        {!showSite && <Intro onPlay={setRevealOrigin} />}
        {showSite && (
          <>
            <Hero startTime={videoTime} onVideoReady={() => setHeroReady(true)} />
              <About />
            <Schedule />
            <Camps />
          </>
        )}
      </main>

      {revealOrigin && !heroReady && (
        <VideoReveal origin={revealOrigin} onComplete={handleRevealComplete} />
      )}
      <SpotsOverlay open={spotsOpen} onClose={() => setSpotsOpen(false)} />
    </>
  );
}
export default App;