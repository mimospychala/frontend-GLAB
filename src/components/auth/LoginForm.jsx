import { useState } from "react";
import ErrorAlert from "../ui/ErrorAlert.jsx";
import { signIn } from "../../api/auth";

export default function LoginForm({ onSuccess, onGoRegister, onContinueWithoutLogin }) {
  const [email, setEmail] = useState("bob@test.ch");
  const [password, setPassword] = useState("password12");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      await signIn({ email, password });
      onSuccess?.();
    } catch (err) {
      setError(err?.message || "Login failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <ErrorAlert message={error} />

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

      

      <div className="d-flex gap-2 mt-3">
        <button className="btn figma-btn-primary flex-fill" disabled={busy}>
          {busy ? "..." : "Sign in"}
        </button>

        <button
          type="button"
          className="btn figma-btn-secondary flex-fill"
          onClick={onGoRegister}
        >
          Register
        </button>
      </div>

      <div className="text-center mt-3">
        <button
          type="button"
          className="btn p-0 figma-link"
          onClick={onContinueWithoutLogin}
        >
          Ohne login fortfahren
        </button>
      </div>
    </form>
  );
}
