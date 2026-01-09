import { Link } from "react-router-dom";
import FavoriteButton from "../ui/FavoriteButton.jsx";

export default function ContainerCard({ container, showFavorite, isFav, onToggleFavorite }) {
  const main =
    container.imageUrls?.[0] ||
    "https://via.placeholder.com/900x450?text=Container";

  function toggle(e) {
    e.preventDefault(); // verhindert Navigation beim Herz klicken
    e.stopPropagation();
    onToggleFavorite?.(container.id);
  }

  return (
    <Link
      to={`/containers/${container.id}`}
      className="text-decoration-none text-dark"
    >
      <div className="card shadow-sm h-100">
        <img
          src={main}
          className="card-img-top"
          alt={container.name}
          style={{ height: 220, objectFit: "cover" }}
        />

        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start">
            <h5 className="card-title mb-1">{container.name}</h5>

            {showFavorite && (
              <FavoriteButton active={isFav} onClick={toggle} />
            )}
          </div>

          <p className="card-text text-muted mb-2">
            Gebot: <b>{container.highestBid ?? "-.-"}</b> CHF • Bids:{" "}
            {container.bidCount ?? 0}
          </p>

          <div className="btn btn-primary w-100">Details</div>
        </div>
      </div>
    </Link>
  );
}
