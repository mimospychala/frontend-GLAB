export default function FilterChips({ onlyFavs, setOnlyFavs, onlyMine, setOnlyMine, disabled }) {
  return (
    <div className="d-flex flex-wrap gap-2">
      <button
        type="button"
        className={`btn figma-chip ${onlyFavs ? "active" : ""}`}
        onClick={() => setOnlyFavs(!onlyFavs)}
        disabled={disabled}
        title={disabled ? "Bitte einloggen" : ""}
      >
        ❤️ Favoriten
      </button>

      <button
        type="button"
        className={`btn figma-chip ${onlyMine ? "active" : ""}`}
        onClick={() => setOnlyMine(!onlyMine)}
        disabled={disabled}
        title={disabled ? "Bitte einloggen" : ""}
      >
        👤 Meine Container
      </button>
    </div>
  );
}
