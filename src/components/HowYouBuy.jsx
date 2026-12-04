const STEPS = [
  {
    title: 'Order your batch',
    text: 'Tell us how many codes you need. The more you order, the less each code costs.',
  },
  {
    title: 'Download print-ready files',
    text: 'Each QR comes with a unique 6-digit ID and 4-digit PIN, as SVG or PNG with a CSV of every code.',
  },
  {
    title: 'Apply, ship and track',
    text: 'Print in your own artwork, ship as usual, and watch activations and alerts in your dashboard.',
  },
];

export default function HowYouBuy() {
  return (
    <section className="sec buy" id="buy">
      <div className="wrap stack-48">
        <div className="sec-head">
          <span className="eyebrow eyebrow--dark">How you buy</span>
          <h2 className="h2">Order codes. Download. Print. Ship.</h2>
          <p className="sec-lead sec-lead--dark">
            Simple volume pricing per code, paid once. No subscription, no hardware, no minimum contract.
          </p>
        </div>
        <div className="buy-steps">
          {STEPS.map((step, i) => (
            <div key={step.title} className="buy-step">
              <span className="buy-num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
        <div className="buy-foot">
          <p>Co-branded finder pages are included. White-label is available for high-volume brands.</p>
          <a className="btn btn-p" href="#contact">Request volume pricing</a>
        </div>
      </div>
    </section>
  );
}
