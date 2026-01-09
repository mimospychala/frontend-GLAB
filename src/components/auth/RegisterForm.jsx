import { useState } from "react";
import ErrorAlert from "../ui/ErrorAlert.jsx";
import { registerAccount } from "../../api/accounts";

export default function RegisterForm({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [balance, setBalance] = useState("500");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    const bal = Number(balance);
    if (Number.isNaN(bal) || bal < 0) {
      setError("Balance must be a valid number (>= 0)");
      return;
    }

    setBusy(true);
    try {
      await registerAccount({
        email,
        username,
        password,
        balance: bal,
      });
      onSuccess?.();
    } catch (err) {
      setError(err?.message || "Register failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <ErrorAlert message={error} />

      {/* Email */}
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          className="form-control figma-input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Value"
          required
        />
      </div>

      {/* Username */}
      <div className="mb-3">
        <label className="form-label">Username</label>
        <input
          className="form-control figma-input"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Value"
          required
        />
      </div>

      {/* Balance */}
      <div className="mb-3">
        <label className="form-label">Balance</label>
        <input
          className="form-control figma-input"
          type="number"
          min="0"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
          placeholder="Value"
          required
        />
      </div>

      {/* Password */}
      <div className="mb-3">
        <label className="form-label">Password</label>
        <input
          className="form-control figma-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Value"
          required
        />
      </div>

      {/* Confirm */}
      <div className="mb-3">
        <label className="form-label">Confirm Password</label>
        <input
          className="form-control figma-input"
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Value"
          required
        />
      </div>

      <button className="btn figma-btn-primary w-100" disabled={busy}>
        {busy ? "..." : "Register"}
      </button>
    </form>
  );
}
