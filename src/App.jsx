import { useState } from "react";
import Intro from "./sections/Intro";
import Hero from "./sections/Hero";
import VideoReveal from "./components/VideoReveal";

function App() {
  const [revealOrigin, setRevealOrigin] = useState(null);
  const [videoTime, setVideoTime] = useState(null)
  function handleRevealComplete (time) {
    setVideoTime(time);
  }

  //after the reveal : show the real website
  if (videoTime !== null){
    return (
      <main>
        <Hero startTime={videoTime} />
      </main>
    )
  }
  //before: the intro screen
  return (
    <main>
      <Intro onPlay={setRevealOrigin} />
      {revealOrigin && <VideoReveal origin={revealOrigin} onComplete={handleRevealComplete} />}
    </main>
  );
}

export default App;