const STEPS = [
  {
    title: 'You apply the code',
    text: 'Download print-ready QR codes and put them on a label, patch, hang tag or card, wherever suits your bag.',
  },
  {
    title: 'The owner activates',
    text: 'Your customer scans, enters the 4-digit PIN and adds their name and number. They agree the number is shown to whoever finds the bag.',
  },
  {
    title: 'A finder scans',
    text: "Any phone camera opens a page with your brand and the owner's number. One tap to call or WhatsApp. No app, no sign-up.",
  },
  {
    title: 'The bag goes home',
    text: 'Owner and finder agree the hand-over. Owners with an alert pack also get a geo-tagged alert on every scan.',
    dark: true,
  },
];

export default function HowItWorks() {
  return (
    <section className="sec" id="how">
      <div className="wrap stack-48">
        <div className="sec-head sec-head--narrow">
          <span className="eyebrow">How it works</span>
          <h2 className="h2">From your factory to a found bag in four steps.</h2>
        </div>
        <div className="steps">
          {STEPS.map((step, i) => (
            <div key={step.title} className={step.dark ? 'step step--dark' : 'step'}>
              <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
