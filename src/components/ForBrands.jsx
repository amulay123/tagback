const DASH_STATS = [
  { label: 'Codes issued', width: '80%', color: '#0E1A2B' },
  { label: 'Activated', width: '55%', color: '#FF5A1F' },
  { label: 'Scan alerts', width: '30%', color: '#2F6FED' },
];

const DASH_COLUMNS = [
  { height: '30%', color: '#FFC4AD' },
  { height: '45%', color: '#FFC4AD' },
  { height: '40%', color: '#FFC4AD' },
  { height: '62%', color: '#FF8A5C' },
  { height: '70%', color: '#FF8A5C' },
  { height: '85%', color: '#FF5A1F' },
];

const TILES = [
  {
    variant: 'tile--dark tile--lg',
    title: 'Your brand at the best moment',
    text: 'The finder page carries your logo. Your customer sees it the moment they get their bag back.',
  },
  {
    variant: 'tile--light',
    title: 'No change to your factory',
    text: 'The code is a print file. It goes on a label or tag your bag already has.',
  },
  {
    variant: 'tile--light',
    title: 'A reason to choose your range',
    text: 'A built-in safety feature helps justify a premium or a travel-safe line on a crowded shelf.',
  },
  {
    variant: 'tile--peach',
    title: 'Nothing to run, nothing recurring',
    text: 'One payment per code. We run the platform, finder pages, owner support and alerts. Owners pay for their own alert packs.',
  },
];

function DashboardIllustration() {
  return (
    <div className="dash" aria-hidden="true">
      <div className="dash-top">
        <span className="dash-title">Brand dashboard</span>
        <span>Illustration</span>
      </div>
      <div className="dash-stats">
        {DASH_STATS.map((stat) => (
          <div key={stat.label} className="dash-stat">
            {stat.label}
            <div className="dash-bar" style={{ width: stat.width, background: stat.color }} />
          </div>
        ))}
      </div>
      <div className="dash-chart">
        {DASH_COLUMNS.map((col, i) => (
          <div key={i} className="dash-col" style={{ height: col.height, background: col.color }} />
        ))}
      </div>
    </div>
  );
}

export default function ForBrands() {
  return (
    <section id="brands" className="secb">
      <div className="wrap stack-48">
        <div className="sec-head">
          <span className="eyebrow">For manufacturers</span>
          <h2 className="h2">A feature on the box, for the price of a label.</h2>
          <p className="sec-lead">
            No electronics, no batteries, no change to your product. Just a reason for customers to pick your bag, and
            a moment they'll remember you by.
          </p>
        </div>
        <div className="bento">
          <div className="span2 tile tile--light tile--lg tile--dash">
            <div className="dash-copy">
              <h3>See your bags in use</h3>
              <p>
                Your TagBack dashboard shows how many codes have been activated and how many scan alerts they
                generate, batch by batch. Real proof of use after the sale.
              </p>
            </div>
            <DashboardIllustration />
          </div>
          {TILES.map((tile) => (
            <div key={tile.title} className={`tile ${tile.variant}`}>
              <h3>{tile.title}</h3>
              <p>{tile.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
