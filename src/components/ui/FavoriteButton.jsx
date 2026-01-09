export default function FavoriteButton({ active, onClick }) {
  return (
    <button
      type="button"
      className="btn btn-sm p-0 border-0 bg-transparent"
      onClick={onClick}
      title={active ? "Aus Favoriten entfernen" : "Zu Favoriten hinzufügen"}
      aria-label={active ? "remove favorite" : "add favorite"}
    >
      <span style={{ fontSize: "1.6rem", color: active ? "#e63946" : "#999" }}>
        {active ? "❤️" : "🤍"}
      </span>
    </button>
  );
}
