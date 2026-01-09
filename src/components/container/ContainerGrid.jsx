import ContainerCard from "./ContainerCard.jsx";

export default function ContainerGrid({ containers, showFavorite, isFavId, onToggleFavorite }) {
  return (
    <div className="row g-3 w-100">
      {containers.map((c) => (
        <div key={c.id} className="col-12 col-md-6 col-lg-4">
          <ContainerCard
            container={c}
            showFavorite={showFavorite}
            isFav={isFavId?.(c.id) ?? false}
            onToggleFavorite={onToggleFavorite}
          />
        </div>
      ))}
    </div>
  );
}
