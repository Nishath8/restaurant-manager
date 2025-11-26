const BASE_URL = '/api';

interface RequestOptions extends RequestInit {
    token?: string;
}

const getHeaders = (token?: string) => {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };

    const storedToken = localStorage.getItem('token');
    if (token || storedToken) {
        headers['Authorization'] = `Bearer ${token || storedToken}`;
    }

    return headers;
};

export const api = {
    get: async <T>(url: string, options: RequestOptions = {}): Promise<T> => {
        const response = await fetch(`${BASE_URL}${url}`, {
            ...options,
            method: 'GET',
            headers: getHeaders(options.token),
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        return response.json();
    },

    post: async <T>(url: string, body: any, options: RequestOptions = {}): Promise<T> => {
        const response = await fetch(`${BASE_URL}${url}`, {
            ...options,
            method: 'POST',
            headers: getHeaders(options.token),
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `API Error: ${response.statusText}`);
        }

        return response.json();
    },

    delete: async <T>(url: string, options: RequestOptions = {}): Promise<T> => {
        const response = await fetch(`${BASE_URL}${url}`, {
            ...options,
            method: 'DELETE',
            headers: getHeaders(options.token),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `API Error: ${response.statusText}`);
        }

        // Handle 204 No Content
        if (response.status === 204) {
            return {} as T;
        }

        return response.json();
    },

    patch: async <T>(url: string, body: any, options: RequestOptions = {}): Promise<T> => {
        const response = await fetch(`${BASE_URL}${url}`, {
            ...options,
            method: 'PATCH',
            headers: getHeaders(options.token),
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `API Error: ${response.statusText}`);
        }

        return response.json();
    },
};
