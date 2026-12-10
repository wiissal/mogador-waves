import { useState } from "react";
import Intro from "./sections/Intro";
import VideoReveal from "./components/VideoReveal";

function App() {
  const [revealOrigin, setRevealOrigin] = useState(null);

  return (
    <main>
      <Intro onPlay={setRevealOrigin} />
      {revealOrigin && <VideoReveal origin={revealOrigin} />}
    </main>
  );
}

export default App;