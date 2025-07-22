const domain = "https://rabeea-appservir.onrender.com";

const appFetch = async (route, method = 'GET', body = null) => {
    const url = domain + route;

    const params = {
        method,
        headers: {}
    };

    if (body) {
        params.headers['Content-Type'] = 'application/json';
        params.body = typeof body === 'string' ? body : JSON.stringify(body);
    }

    try {
        const res = await fetch(url, params);
        if (!res.ok) {
            throw new Error(`HTTP error! Status: ${res.status}`);
        }

        const resJson = await res.json();
        console.log(`[${method}] ${route} response:`, resJson);
        return resJson;

    } catch (error) {
        console.error(`[${method}] ${route} error:`, error);
        return null;
    }
};

// Usage examples
export const findProduct = async () => {
    console.log("Calling findProduct...");
    return await appFetch('/findProduct', 'POST');
};

export const getAllUsers = async () => {
    console.log("Calling getAllUsers...");
    return await appFetch('/getAllUsers', 'GET');
};
