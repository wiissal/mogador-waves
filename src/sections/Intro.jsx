import LiveClock from "../components/LiveClock";
import "./Intro.css";

function Intro() {
  return (
    <section className="intro">
      <p className="intro__brand">Mogador Waves</p>

      <div className="intro__headline">
        <h1 className="intro__title">
          Where Wind <br /> and Waves Unite.
        </h1>

        <button className="intro__play" aria-label="Play video">
          <video
            className="intro__play-video"
            src="/videos/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <span className="intro__play-icon" />
        </button>
      </div>

      <div className="intro__footer">
        <span>
          # <LiveClock />
        </span>
        <span>Riding since 2020</span>
        <span>// Essaouira, Morocco</span>
      </div>
    </section>
  );
}

export default Intro;
