import { useState } from "react";
import Intro from "./sections/Intro";
import Hero from "./sections/Hero";
import VideoReveal from "./components/VideoReveal";
import Navbar from "./components/Navbar";
import Schedule from "./sections/Schedule";

function App() {
  const [revealOrigin, setRevealOrigin] = useState(null);
  const [videoTime, setVideoTime] = useState(null);
  function handleRevealComplete(time) {
    setVideoTime(time);
  }

  //after the reveal : show the real website
  if (videoTime !== null) {
    return (
      <>
        <main>
          <Navbar />
          <Hero startTime={videoTime} />
          <Schedule />
        </main>
      </>
    );
  }
  //before: the intro screen
  return (
    <main>
      <Intro onPlay={setRevealOrigin} />
      {revealOrigin && (
        <VideoReveal origin={revealOrigin} onComplete={handleRevealComplete} />
      )}
    </main>
  );
}

export default App;
