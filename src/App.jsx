import { useState } from "react";
import Intro from "./sections/Intro";
import Hero from "./sections/Hero";
import VideoReveal from "./components/VideoReveal";
import Navbar from "./components/Navbar";
import Schedule from "./sections/Schedule";
import About from "./sections/About";
import Camps from "./sections/Camps";

function App() {
  const [revealOrigin, setRevealOrigin] = useState(null);
  const [videoTime, setVideoTime] = useState(null);
  const [heroReady, setHeroReady] = useState(false);

  const showSite = videoTime !== null;

  return (
    <>
      {showSite && <Navbar />}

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
        <VideoReveal origin={revealOrigin} onComplete={setVideoTime} />
      )}
    </>
  );
}
export default App;