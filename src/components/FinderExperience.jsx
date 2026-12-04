import tagImg from '../assets/luggage-tag.jpg';
import { PhoneIcon, PinIcon, QrIcon, ShieldIcon } from './Icons.jsx';

const FEATURES = [
  {
    Icon: QrIcon,
    title: 'Scan with any phone camera',
    text: 'No app or account. If the QR is damaged, the printed 6-digit tag ID still works.',
  },
  {
    Icon: PhoneIcon,
    title: 'One tap to call or WhatsApp',
    text: 'Owners choose to show their number when they activate, and can change it at any time.',
  },
  {
    Icon: PinIcon,
    title: 'Geo-tagged alerts, when owners want them',
    text: 'Owners can add a low-cost alert pack to get the scan location on WhatsApp, even if the finder never calls.',
  },
  {
    Icon: ShieldIcon,
    title: 'Nothing personal printed on the bag',
    text: "The owner's details appear only when someone scans the code.",
  },
];

function PhoneMockup() {
  return (
    <div className="phone" role="img" aria-label="Example of the finder page on a phone">
      <div className="phone-screen">
        <div className="phone-top">
          <span className="phone-brand">YOUR BRAND</span>
          <span className="phone-app">TagBack</span>
        </div>
        <img className="phone-img" src={tagImg} alt="Photo of the owner's navy suitcase with an orange tag" loading="lazy" />
        <p className="phone-title">You've found Maya's bag.</p>
        <p className="phone-text">Thank you for helping. Please contact the owner to arrange its return.</p>
        <span className="phone-btn phone-btn--call">Call owner</span>
        <span className="phone-btn phone-btn--wa">WhatsApp owner</span>
        <span className="phone-foot">Tag ID 482 915 · Share my location with the owner</span>
      </div>
    </div>
  );
}

export default function FinderExperience() {
  return (
    <section className="sec finder">
      <div className="wrap finder-inner">
        <div className="phone-col">
          <PhoneMockup />
        </div>
        <div className="finder-copy">
          <div className="finder-head">
            <span className="eyebrow">The finder and owner experience</span>
            <h2 className="h2">Simple enough for any stranger to help.</h2>
          </div>
          <div className="features">
            {FEATURES.map(({ Icon, title, text }) => (
              <div key={title} className="feature">
                <span className="feature-icon"><Icon /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
