const URL = "http://localhost:8080";

import { saveSession, removeSession } from "./session";

export async function signIn(user) {
  const response = await fetch(`${URL}/accounts/signin`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  const data = await response.json();
  // erwartet: { token, account }
  saveSession(data);

  return data;
}

export function signOut() {
  removeSession();
}
