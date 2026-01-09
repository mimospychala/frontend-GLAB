const URL = "http://localhost:8080";

import { getJWTToken } from "./session";

export async function fetchBidsByContainer(containerId) {
    const response = await fetch(`${URL}/bids?containerId=${containerId}`);

    if (!response.ok) {
        throw new Error("An error occurred while fetching bids");
    }

    return await response.json();
}

export async function fetchBidsByAccount(accountId) {
    const response = await fetch(`${URL}/bids?accountId=${accountId}`);

    if (!response.ok) {
        throw new Error("An error occurred while fetching bids");
    }

    return await response.json();
}

export async function createBid(bid) {
    const response = await fetch(`${URL}/bids`, {
        method: "POST",
        headers: {
            "content-type": "application/json",
            "authorization": `Bearer ${getJWTToken()}`,
        },
        body: JSON.stringify(bid),
    });

    if (!response.ok) {
        let msg = "Failed to bid";
        try {
            const data = await response.json();
            if (data?.message) msg = data.message;
        } catch (_) { }
        throw new Error(msg);
    }


    return await response.json();
}
