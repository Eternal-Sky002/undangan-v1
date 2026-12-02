import { Icon } from './Icons.jsx';

export default function StorySection() {
  return (
    <section className="intro section-pad" id="story">
      <Icon name="flower1" className="gamepad-sprinkle intro-gamepad" />
      <div className="section-index"><span>01</span> PLAYER BACKSTORY</div>
      <div className="couple-intro" aria-label="Nama lengkap dan orang tua mempelai">
        <div className="couple-profile">
          <div className="couple-photo-frame">
            <div className="couple-photo-clip">
              <img
                className="couple-photo couple-photo-bride"
                src="/photos/wanita.JPG"
                alt="Foto mempelai wanita"
                loading="lazy"
              />
            </div>
          </div>
          <p className="couple-role">MEMPELAI WANITA</p>
          <h3>Novielia Alfianita, A.Md.</h3>
          <p className="couple-family">Putri tunggal dari Bapak Bambang dan Ibu Sri</p>
          <a className="couple-instagram" href="https://www.instagram.com/novielialfnt/" target="_blank" rel="noreferrer">
            @novielialfnt <Icon name="arrow-up-right" />
          </a>
        </div>
        <span className="couple-ampersand" aria-hidden="true">&amp;</span>
        <div className="couple-profile">
          <div className="couple-photo-frame">
            <div className="couple-photo-clip">
              <img
                className="couple-photo couple-photo-groom"
                src="/photos/pria.JPG"
                alt="Foto mempelai pria"
                loading="lazy"
              />
            </div>
          </div>
          <p className="couple-role">MEMPELAI PRIA</p>
          <h3>Wahyu Rio Mahendra, A.Md.</h3>
          <p className="couple-family">Putra kedua dari Bapak Arifin dan Ibu Tri</p>
          <a className="couple-instagram" href="https://www.instagram.com/eternal_sky.kuro/" target="_blank" rel="noreferrer">
            @eternal_sky.kuro <Icon name="arrow-up-right" />
          </a>
        </div>
      </div>
      <div className="intro-grid">
        <div className="intro-title">
          <p className="eyebrow eyebrow-dark">TWO HEARTS, ONE SAVE FILE</p>
          <h2>Every great<br />game starts with<br /><em>a little magic.</em></h2>
        </div>
        <div className="intro-copy">
          <Icon name="heart-fill" className="intro-heart" />
          <p>Berawal dari obrolan sederhana yang terasa seperti menemukan level rahasia, perjalanan kami tumbuh menjadi hal paling indah. Kini, kami siap membuka babak baru—dan akan sangat berarti jika kamu ikut merayakannya.</p>
          <p className="signature">Dengan cinta, <strong>Novi &amp; Rio</strong></p>
          <div className="intro-stats">
            <div><strong>2014.11.04</strong><span>FIRST HELLO</span></div>
            <div><strong>∞</strong><span>CONTINUES...</span></div>
          </div>
        </div>
      </div>
      <a className="section-next" href="#details">NEXT: WAKTU &amp; ACARA <span><Icon name="chevron-down" /></span></a>
    </section>
  );
}
