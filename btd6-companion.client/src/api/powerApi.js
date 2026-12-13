export async function getPowers(signal) {
    const response = await fetch("/api/power", { signal });

    if (!response.ok) {
        throw new Error(`Failed to load powers (${response.status}).`);
    }

    return await response.json();
}

export async function getPower(id, signal) {
    const response = await fetch(`/api/power/${name}`, { signal });

    if (!response.ok) {
        throw new Error(`Failed to load powers (${response.status}).`);
    }

    return await response.json();
}