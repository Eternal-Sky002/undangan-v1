import { Icon } from './Icons.jsx';

export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> PLAYER 01 + PLAYER 02</p>
        <h1>THE NEXT<br /><em>LEVEL</em> IS<br />TOGETHER<span className="period">.</span></h1>
        <p className="hero-description">Satu kisah, dua pemain, dan petualangan baru yang dimulai bersama.</p>
        <a href="#story" className="button button-light">
          MULAI PETUALANGAN <Icon name="chevron-down" />
        </a>
        <figure className="hero-copy-photo">
          <img
            src="/photos/hero.JPG"
          />
        </figure>
        <p className="hero-date"><span className="status-dot" /> 9 JANUARI 2027 <span className="date-divider">/</span> MALANG, INDONESIA</p>
      </div>

      <div className="hero-art">
        <Icon name="flower1" className="hero-spark spark-one" />
        <Icon name="flower2" className="hero-spark spark-two" />
        <Icon name="flower1" className="gamepad-sprinkle hero-gamepad-one" />
        <Icon name="flower2" className="gamepad-sprinkle hero-gamepad-two" />
        <figure className="hero-photo-secondary">
          <img
            src="/photos/frame_kecil.JPG"
          />
        </figure>
        <div className="hero-photo pixel-frame">
          <img
            src="/photos/frame.JPG"
          />
        </div>
        <div className="hero-side-note">A LOVE STORY IN GAME &amp; REAL LIFE <Icon name="flower1" /></div>
      </div>
      <a className="scroll-cue" href="#story"><span /> NEXT: OUR STORY <Icon name="chevron-down" /></a>
    </section>
  );
}
