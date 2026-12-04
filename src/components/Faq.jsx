const FAQS = [
  {
    q: 'Do we need to change our product or factory?',
    a: 'No. You receive print files and apply the code on any label, patch, tag or card you already produce.',
  },
  {
    q: 'Is there an ongoing fee for us?',
    a: 'No. You pay once per code. Owners who want geo-tagged scan alerts buy their own alert packs.',
  },
  {
    q: 'Does the finder or owner need an app?',
    a: 'No. The finder scans with any phone camera. The owner activates and manages the tag in a web browser.',
  },
  {
    q: "Is the owner's number shown to the finder?",
    a: "Yes, with the owner's agreement at activation, so the finder can call straight away. Owners can change their name and number at any time.",
  },
  {
    q: 'What if the QR code gets damaged?',
    a: 'Every code has a printed 6-digit ID, so a finder can still look the tag up and reach the owner.',
  },
  {
    q: 'Can the finder page carry only our brand?',
    a: 'Co-branded pages are standard. White-label pages are available for high-volume brands.',
  },
  {
    q: 'Where does TagBack work?',
    a: 'The finder page opens in any smartphone browser with a data connection, so your bags are covered wherever your customers travel.',
  },
];

export default function Faq() {
  return (
    <section className="sec" id="faq">
      <div className="wrap faq-inner">
        <div className="faq-head">
          <span className="eyebrow">FAQ</span>
          <h2 className="h2">Questions brands ask us.</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
