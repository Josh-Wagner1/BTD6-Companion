export async function getCosmetics(signal) {
    const response = await fetch("/api/cosmetic", { signal });

    if (!response.ok) {
        throw new Error(`Failed to load cosmetics (${response.status}).`);
    }

    return await response.json();
}

export async function getCosmetic(id, signal) {
    const response = await fetch(`/api/cosmetic/${id}`, { signal });

    if (!response.ok) {
        throw new Error(`Failed to load cosmetics (${response.status}).`);
    }

    return await response.json();
}
