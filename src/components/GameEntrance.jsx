import { Icon } from './Icons.jsx';

export default function GameEntrance({ recipientName, isEntering, onEnter }) {
  return (
    <section className={`game-entrance${isEntering ? ' is-entering' : ''}`} aria-labelledby="entrance-title">
      <div className="entrance-stars" aria-hidden="true" />
      <div className="link-hud" aria-hidden="true">
        <span className="link-hud-corner link-hud-top-left" />
        <span className="link-hud-corner link-hud-top-right" />
        <span className="link-hud-corner link-hud-bottom-left" />
        <span className="link-hud-corner link-hud-bottom-right" />
        <span className="link-hud-ring" />
        <span className="link-hud-scanline" />
        <span className="link-hud-label link-hud-label-top">LINK SYSTEM <i>·</i> CONNECTING</span>
        <span className="link-hud-label link-hud-label-bottom">WELCOME, PLAYER <i>01</i></span>
        <span className="link-hud-message">WORLD LINKED</span>
        <span className="link-hud-submessage">ENTERING SHARED WORLD</span>
        <span className="link-hud-progress"><i /></span>
      </div>
      <div className="entrance-frame">
        <p className="entrance-kicker"><Icon name="heart-fill" /> A LOVE STORY, NEXT LEVEL</p>
        <div className="entrance-art" aria-hidden="true">
          <span className="entrance-orbit entrance-orbit-one" />
          <span className="entrance-orbit entrance-orbit-two" />
          <img
            className="entrance-anime"
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=85"
            alt=""
          />
          <Icon name="flower2" className="entrance-spark entrance-spark-one" />
          <Icon name="heart-fill" className="entrance-spark entrance-spark-two" />
        </div>
        <p className="entrance-recipient">UNTUK {recipientName}</p>
        <p className="entrance-overline">NOVI <span>+</span> RIO</p>
        <h1 id="entrance-title" className="entrance-title">The next level<br /><em>starts here.</em></h1>
        <button className="entrance-button" type="button" disabled={isEntering} onClick={onEnter}>
          <Icon name="play-fill" /> {isEntering ? 'MEMASUKI PERMAINAN...' : 'MASUK KE PERMAINAN'} <Icon name="arrow-up-right" />
        </button>
        <p className="entrance-hint">YOUR STORY STARTS HERE <span>·</span> 9 JANUARI 2027</p>
      </div>
      <span className="entrance-corner entrance-corner-top">SYSTEM ONLINE · 01</span>
      <span className="entrance-corner entrance-corner-bottom">PLAYER 01 + PLAYER 02</span>
    </section>
  );
}
