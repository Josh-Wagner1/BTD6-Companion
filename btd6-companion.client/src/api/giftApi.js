export async function getGifts(signal) {
    const response = await fetch("/api/gift", { signal });

    if (!response.ok) {
        throw new Error(`Failed to load gift codes (${response.status}).`);
    }

    return await response.json();
}

export async function getGift(id, signal) {
    const response = await fetch(`/api/gift/${id}`, { signal });

    if (!response.ok) {
        throw new Error(`Failed to load gift codes (${response.status}).`);
    }

    return await response.json();
}
