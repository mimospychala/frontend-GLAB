const URL = "http://localhost:8080";

export async function registerAccount(account) {
  const response = await fetch(`${URL}/accounts/signup`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(account),
  });

  if (!response.ok) {
    if (response.status === 409) throw new Error("Email oder Username existiert bereits");
    throw new Error("Registration failed");
  }

  return await response.json();
}
