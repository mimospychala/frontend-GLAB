import { useState } from "react";
import ErrorAlert from "../ui/ErrorAlert.jsx";

export default function BidPanel({ container, onBid, isFav, onToggleFav }) {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");

    const value = Number(amount);
    if (!value || value <= 0) {
      setError("Bitte einen gültigen Betrag eingeben.");
      return;
    }

    try {
      await onBid?.(value);
      setAmount("");
    } catch (err) {
      setError(err?.message || "Bid failed");
    }
  }

  return (
    <div className="card detail-card">
      <div className="card-body">
        <h5 className="card-title mb-2">{container?.name}</h5>

        <div className="d-flex gap-2 flex-wrap mb-3">
          <span className="detail-pill">
            Highest: {container?.highestBid ?? "-.-"} CHF
          </span>
          <span className="detail-pill">
            Bids: {container?.bidCount ?? 0}
          </span>
        </div>

        <ErrorAlert message={error} />

        <form onSubmit={submit}>
          <label className="form-label">neues Gebot</label>
          <input
            className="form-control figma-input mb-2"
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Value"
          />

          <button className="btn figma-btn-primary w-100" type="submit">
            Bieten
          </button>
        </form>

        
        <button
          className="btn btn-outline-light w-100 mt-3"
          type="button"
          onClick={onToggleFav}
          disabled={!onToggleFav}
        >
          {isFav ? "aus Favos entfernen" : "zu Favos hinzufügen"}
        </button>
      </div>
    </div>
  );
}
