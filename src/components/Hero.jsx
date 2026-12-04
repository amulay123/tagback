import heroImg from '../assets/hero-scan.jpg';

const CHECKS = ['No app', 'No battery', 'Works with any phone camera', 'Your brand on every scan'];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="pill"><span className="pill-dot" />Lost &amp; found QR for luggage and bag brands</span>
          <h1 className="h1">Every bag you make can find its way home.</h1>
          <p className="hero-lead">
            TagBack puts a lost &amp; found QR on every bag you manufacture. Whoever finds a lost bag scans it and
            calls the owner in one tap, and your brand is on the screen when the bag comes back.
          </p>
          <div className="btn-row">
            <a className="btn btn-p" href="#contact">Get QR codes for your bags</a>
            <a className="btn btn-s" href="#how">See how it works</a>
          </div>
          <div className="checks">
            {CHECKS.map((item) => <span key={item}>{`✓ ${item}`}</span>)}
          </div>
        </div>
        <div className="hero-media">
          <img
            className="hero-img"
            src={heroImg}
            width="1536"
            height="1024"
            alt="A suitcase with a TagBack QR tag is scanned by a finder's phone, and the owner gets a notification with the location"
          />
        </div>
      </div>
    </section>
  );
}
