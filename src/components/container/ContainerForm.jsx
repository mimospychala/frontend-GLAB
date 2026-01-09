import { useState } from "react";
import ErrorAlert from "../ui/ErrorAlert.jsx";

export default function ContainerForm({
  title,
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [description, setDescription] = useState(initialValues?.description ?? "");

  // ✅ askingPrice (als String im Input)
  const [askingPrice, setAskingPrice] = useState(
    initialValues?.askingPrice !== undefined && initialValues?.askingPrice !== null
      ? String(initialValues.askingPrice)
      : ""
  );

  // ✅ Bilder
  const [imageUrls, setImageUrls] = useState(() => {
    const imgs = Array.isArray(initialValues?.imageUrls) ? initialValues.imageUrls : [];
    return imgs.length > 0 ? imgs : [""];
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function updateImageAt(index, value) {
    setImageUrls((prev) => prev.map((u, i) => (i === index ? value : u)));
  }

  function addImageField() {
    setImageUrls((prev) => [...prev, ""]);
  }

  function removeImageField(index) {
    setImageUrls((prev) => {
      const copy = prev.filter((_, i) => i !== index);
      return copy.length > 0 ? copy : [""];
    });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");

    const cleanedImages = imageUrls.map((s) => s.trim()).filter((s) => s.length > 0);

    // ✅ askingPrice validieren (optional)
    const priceStr = askingPrice.trim();
    const price = priceStr.length === 0 ? null : Number(priceStr);

    if (priceStr.length > 0 && (Number.isNaN(price) || price < 0)) {
      setError("Preisvorstellung muss eine Zahl >= 0 sein.");
      return;
    }

    setBusy(true);
    try {
      await onSubmit?.({
        name: name.trim(),
        description: description.trim(),
        imageUrls: cleanedImages,

        // ✅ Backend-Feldname
        askingPrice: price,
      });
    } catch (err) {
      setError(err?.message || "Save failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="detail-bg">
      <h2 className="mb-3">{title}</h2>
      <ErrorAlert message={error} />

      <form onSubmit={submit} className="card detail-card">
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              className="form-control figma-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* ✅ Preisvorstellung */}
          <div className="mb-3">
            <label className="form-label">Preisvorstellung (CHF)</label>
            <input
              className="form-control figma-input"
              type="number"
              min="0"
              step="0.01"
              value={askingPrice}
              onChange={(e) => setAskingPrice(e.target.value)}
              placeholder="Value"
            />
            <div className="detail-muted mt-1">
              Optional – leer lassen, falls keine Preisvorstellung.
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Beschreibung</label>
            <textarea
              className="form-control figma-input"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* ✅ Bilder */}
          <div className="mb-3">
            <label className="form-label">Bilder (URLs)</label>

            <div className="d-flex flex-column gap-2">
              {imageUrls.map((url, idx) => (
                <div key={idx} className="d-flex gap-2">
                  <input
                    className="form-control figma-input"
                    value={url}
                    onChange={(e) => updateImageAt(idx, e.target.value)}
                    placeholder="https://..."
                  />
                  <button
                    type="button"
                    className="btn btn-outline-light"
                    onClick={() => removeImageField(idx)}
                    title="Entfernen"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <button type="button" className="btn btn-outline-light mt-2" onClick={addImageField}>
              + Bild hinzufügen
            </button>

            <div className="detail-muted mt-2">
              Tipp: Leere Felder werden beim Speichern ignoriert.
            </div>
          </div>

          <div className="d-flex gap-2">
            <button className="btn figma-btn-primary flex-fill" disabled={busy}>
              {busy ? "..." : submitLabel}
            </button>
            <button
              className="btn btn-outline-light flex-fill"
              type="button"
              onClick={onCancel}
              disabled={busy}
            >
              Abbrechen
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
