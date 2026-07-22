let refreshPromise = null;

async function refreshToken() {
    const response = await fetch(
        "http://localhost:3001/api/refresh-token",
        {
            method:"POST",
            credentials:"include"
        }
    );

    const data = await response.json();

    localStorage.setItem("token", data.token);

    return data.token;
}

export async function getValidToken() {
    if (!refreshPromise) {
        refreshPromise = refreshToken()
            .finally(() => refreshPromise = null);
    }

    return refreshPromise;
}