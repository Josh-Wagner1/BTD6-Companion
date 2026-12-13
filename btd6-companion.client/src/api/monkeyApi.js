// Response handler
async function handleResponse(response, entity) {
    if (!response.ok) {
        const details = await response.text();

        console.error("API Error:", {
            status: response.status,
            statusText: response.statusText,
            details
        });

        throw new Error(
            response.status === 404
                ? `${entity} not found.`
                : `Failed to load ${entity} (${response.status}).`
        );
    }

    const data = await response.json();

    if (!data) {
        throw new Error(`No ${entity.toLowerCase()} data was returned.`);
    }

    return data;
}

// Api calls
export async function getMonkey(name, signal) {
    const response = await fetch(
        `/api/monkey/${encodeURIComponent(name)}`,
        { signal }
    );

    return handleResponse(response, "Monkey");
}

export async function getMonkeys(signal) {
    const response = await fetch(
        "/api/monkey",
        { signal }
    );

    return handleResponse(response, "Monkeys");
}
