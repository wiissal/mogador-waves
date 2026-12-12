import "./Hero.css";

function Hero({ startTime = 0 }) {
  return (
    <section className="hero" id="home">
      <video
        className="hero__video"
        src="/videos/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        onLoadedMetadata={(e) => {
          e.currentTarget.currentTime = startTime;
        }}
      />
      <div className="hero__grid" aria-hidden="true" />
    </section>
  );
}

export default Hero;