import { useEffect, useState } from "react";

const KEY_PREFIX = "favorites_";
const FAV_EVENT = "favorites-changed";

function storageKey(accountId) {
  return `${KEY_PREFIX}${accountId}`;
}

export function getFavorites(accountId) {
  if (!accountId) return [];
  const raw = localStorage.getItem(storageKey(accountId));
  return raw ? JSON.parse(raw) : [];
}

export function setFavorites(accountId, favorites) {
  localStorage.setItem(storageKey(accountId), JSON.stringify(favorites));
  window.dispatchEvent(new CustomEvent(FAV_EVENT, { detail: { accountId } }));
}

export function toggleFavorite(accountId, containerId) {
  if (!accountId) return [];

  const favs = getFavorites(accountId);
  const updated = favs.includes(containerId)
    ? favs.filter((id) => id !== containerId)
    : [...favs, containerId];

  setFavorites(accountId, updated);
  return updated;
}

export function isFavorite(accountId, containerId) {
  return getFavorites(accountId).includes(containerId);
}


export function useFavorites(accountId) {
  const [favorites, setFavs] = useState(() => getFavorites(accountId));

  useEffect(() => {
    setFavs(getFavorites(accountId));
  }, [accountId]);

  useEffect(() => {
    const onStorage = (event) => {
      if (!accountId) return;
      if (event.key === storageKey(accountId)) {
        setFavs(getFavorites(accountId));
      }
    };

    const onCustom = (event) => {
      if (!accountId) return;
      if (event.detail?.accountId === accountId) {
        setFavs(getFavorites(accountId));
      }
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener(FAV_EVENT, onCustom);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(FAV_EVENT, onCustom);
    };
  }, [accountId]);

  const toggle = (containerId) => toggleFavorite(accountId, containerId);
  const has = (containerId) => favorites.includes(containerId);

  return { favorites, toggle, has };
}
