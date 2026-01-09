import { useState } from "react";
import FormField from "../ui/FormField.jsx";
import ErrorAlert from "../ui/ErrorAlert.jsx";

export default function BidForm({ onBid }) {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    setError("");

    const n = Number(amount);
    if (!n || n <= 0) {
      setError("Bitte ein gültiges Gebot eingeben.");
      return;
    }

    onBid?.(n);
    setAmount("");
  }

  return (
    <form onSubmit={submit}>
      <ErrorAlert message={error} />

      <FormField label="Gebot (CHF)" id="bid-amount">
        <input
          id="bid-amount"
          className="form-control"
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="z.B. 50"
        />
      </FormField>

      <button className="btn btn-success w-100">Bieten</button>
    </form>
  );
}
