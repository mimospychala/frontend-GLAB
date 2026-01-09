import { useEffect, useMemo, useState } from "react";
import { fetchContainers } from "../api/containers";
import Loading from "../components/ui/Loading.jsx";
import ErrorAlert from "../components/ui/ErrorAlert.jsx";
import ContainerGrid from "../components/container/ContainerGrid.jsx";
import { useCurrentUser } from "../api/session";
import { useFavorites } from "../api/favorites";

import SearchBar from "../components/ui/SearchBar.jsx";
import FilterChips from "../components/ui/FilterChips.jsx";

export default function DiscoverPage() {
  const user = useCurrentUser();
  const { favorites, toggle, has } = useFavorites(user?.id);

  const [query, setQuery] = useState("");
  const [containers, setContainers] = useState([]);
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [onlyMine, setOnlyMine] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchContainers(query);
      setContainers(data);
    } catch (err) {
      setError(err?.message || "Could not load containers");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visibleContainers = useMemo(() => {
    let list = containers;

    if (user && onlyFavs) {
      list = list.filter((c) => favorites.includes(c.id));
    }

    if (user && onlyMine) {
      list = list.filter((c) => c.ownerId === user.id);
    }

    return list;
  }, [containers, user, onlyFavs, favorites, onlyMine]);

  return (
    <div className="w-100">
      <div className="figma-panel mb-3">
        <div className="d-flex flex-column flex-lg-row gap-3 align-items-lg-center justify-content-between">
          <div className="flex-grow-1">
            <div className="figma-section-title mb-2">Discover</div>
            <SearchBar value={query} onChange={setQuery} onSearch={load} />
          </div>

          <div className="d-flex flex-column align-items-lg-end gap-2">
            <div className="figma-section-title mb-1">Filter</div>
            <FilterChips
              onlyFavs={onlyFavs}
              setOnlyFavs={setOnlyFavs}
              onlyMine={onlyMine}
              setOnlyMine={setOnlyMine}
              disabled={!user}
            />
            {!user && <div className="figma-hint">Login nötig für Filter</div>}
          </div>
        </div>
      </div>

      <ErrorAlert message={error} />
      {loading ? (
        <Loading />
      ) : (
        <ContainerGrid
          containers={visibleContainers}
          showFavorite={!!user}
          isFavId={has}
          onToggleFavorite={toggle}
        />
      )}
    </div>
  );
}
