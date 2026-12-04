const ROWS = [
  ['Cost per bag', 'Low', 'A device per bag', 'A few cents, built in'],
  ['Finder can reach the owner', 'If still readable', 'Only if set up for it', 'One tap to call or WhatsApp'],
  ['Personal details on the bag', 'Yes', 'No', 'No, shown only on scan'],
  ['Battery or charging', 'No', 'Yes', 'No'],
  ['Your brand on it', 'Rarely', 'No', 'On every scan'],
];

export default function Comparison() {
  return (
    <section className="secb">
      <div className="wrap stack-32">
        <h2 className="h2 compare-title">Why a QR beats a paper tag, and costs a fraction of a tracker.</h2>
        <div className="table-wrap">
          <table className="ct">
            <thead>
              <tr>
                <th scope="col" />
                <th scope="col">Paper name tag</th>
                <th scope="col">Bluetooth tracker</th>
                <th scope="col" className="us">TagBack</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, paper, tracker, tagback]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{paper}</td>
                  <td>{tracker}</td>
                  <td className="us">{tagback}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
