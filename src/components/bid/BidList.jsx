export default function BidList({ bids }) {
  return (
    <div className="card detail-card mt-3">
      <div className="card-body">
        <h6 className="mb-3">Bids</h6>

        {bids.length === 0 ? (
          <div className="detail-muted">Keine Gebote</div>
        ) : (
          <ul className="list-group">
            {bids.map((b) => (
              <li
                key={b.id}
                className="list-group-item d-flex justify-content-between"
                style={{ background: "rgba(255,255,255,0.65)", border: "none" }}
              >
                <span>{b.accountName ?? b.accountId}</span>
                <b>{b.amount} CHF</b>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
