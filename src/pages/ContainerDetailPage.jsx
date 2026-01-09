import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchContainerById, deleteContainer } from "../api/containers";
import { createBid, fetchBidsByContainer } from "../api/bids";
import { useCurrentUser } from "../api/session";

import Loading from "../components/ui/Loading.jsx";
import ErrorAlert from "../components/ui/ErrorAlert.jsx";
import ImageGallery from "../components/container/ImageGallery.jsx";
import BidPanel from "../components/bid/BidPanel.jsx";
import BidList from "../components/bid/BidList.jsx";

import { useFavorites } from "../api/favorites";

export default function ContainerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useCurrentUser();
  const { has, toggle } = useFavorites(user?.id);

  const [container, setContainer] = useState(null);
  const [bids, setBids] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadAll() {
    setLoading(true);
    setError("");
    try {
      const c = await fetchContainerById(id);
      setContainer(c);
      const b = await fetchBidsByContainer(id);
      setBids(b);
    } catch (err) {
      setError(err?.message || "Could not load container");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function onBid(amount) {
    setError("");
    if (!user?.id) {
      setError("Bitte zuerst einloggen, um zu bieten.");
      return;
    }

    try {
      await createBid({
        accountId: user.id,
        containerId: Number(id),
        amount: Number(amount),
      });

      await loadAll();
    } catch (err) {
      setError(err?.message || "Bid failed");
    }
  }

  async function onDelete() {
    if (!container) return;
    const ok = window.confirm("Willst du diesen Container wirklich löschen?");
    if (!ok) return;

    setError("");
    try {
      await deleteContainer(container.id);
      navigate("/discover");
    } catch (err) {
      setError(err?.message || "Delete failed");
    }
  }

  if (loading) return <Loading />;
  if (!container) return <ErrorAlert message={error || "Not found"} />;

  const isOwner = user && container.ownerId === user.id;
  const isFav = user ? has(container.id) : false;

  return (
    <div className="detail-bg">
      <div className="mb-3 d-flex justify-content-between align-items-center">
        <Link className="figma-link" to="/discover">
          ← Zurück
        </Link>

        {isOwner && (
          <div className="d-flex gap-2">
            <button
              className="btn btn-light"
              type="button"
              onClick={() => navigate(`/containers/${container.id}/edit`)}
            >
              Bearbeiten
            </button>
            <button className="btn btn-danger" type="button" onClick={onDelete}>
              Löschen
            </button>
          </div>
        )}
      </div>

      <ErrorAlert message={error} />

      <div className="row g-3">
        <div className="col-12 col-lg-8">
          <ImageGallery imageUrls={container.imageUrls || []} />

          <div className="card detail-card mt-3">
            <div className="card-body">
              <h5>Beschreibung</h5>
              <p className="mb-0">{container.description}</p>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <BidPanel
            container={container}
            onBid={onBid}
            isFav={isFav}
            onToggleFav={user ? () => toggle(container.id) : null}
          />
          <BidList bids={bids} />
        </div>
      </div>
    </div>
  );
}
