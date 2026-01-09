const URL = "http://localhost:8080";

import { getJWTToken } from "./session";

export async function fetchContainers(name, ownerId) {
  const params = new URLSearchParams();
  if (name) params.set("name", name);
  if (ownerId) params.set("ownerId", ownerId);

  const query = params.toString() ? `?${params.toString()}` : "";

  const response = await fetch(`${URL}/containers${query}`);

  if (!response.ok) {
    throw new Error("An error occurred while fetching containers");
  }

  return await response.json();
}

export async function fetchContainerById(id) {
  const response = await fetch(`${URL}/containers/${id}`);

  if (!response.ok) {
    throw new Error("An error occurred while fetching container");
  }

  return await response.json();
}

export async function createContainer(container) {
  const response = await fetch(`${URL}/containers`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "authorization": `Bearer ${getJWTToken()}`,
    },
    body: JSON.stringify(container),
  });

  if (!response.ok) {
    throw new Error("An error occurred while creating container");
  }

  return await response.json();
}

export async function updateContainer(id, update) {
  const response = await fetch(`${URL}/containers/${id}`, {
    method: "PATCH",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${getJWTToken()}`,
    },
    body: JSON.stringify(update),
  });

  if (!response.ok) {
    let msg = "An error occured while updating container";
    try {
      const data = await response.json();
      if (data?.message) msg = data.message;
    } catch (_) { }
    throw new Error(msg);
  }

  return await response.json();
}

export async function deleteContainer(id) {
  const response = await fetch(`${URL}/containers/${id}`, {
    method: "DELETE",
    headers: {
      authorization: `Bearer ${getJWTToken()}`,
    },
  });

  if (!response.ok) {
    let msg = "An error occured while deleting container";
    try {
      const data = await response.json();
      if (data?.message) msg = data.message;
    } catch (_) { }
    throw new Error(msg);
  }
}
