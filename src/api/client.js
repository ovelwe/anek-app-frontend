<<<<<<< HEAD
const BASE_URL = import.meta.env.VITE_API_URL || ''

export const api = async (endpoint, { method = 'GET', body = null } = {}) => {
    const config = {
        method,
        headers: { 'Content-Type': 'application/json' },
        ...(body && { body: JSON.stringify(body) }),
        credentials: 'include'
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, config)
    const data = await response.json()

    if (!response.ok) {
        if (response.status === 401) {
            window.dispatchEvent(new Event('unauthorized'))
            throw new Error("Unauthorized")
        }
        throw new Error(data.message || data.detail || "Error")
    }

    return data
}
=======
const BASE_URL = import.meta.env.VITE_API_URL

export const api = async (endpoint, { method = 'GET', body = null } = {}) => {
    const config = {
        method,
        headers: { 'Content-Type': 'application/json' },
        ...(body && { body: JSON.stringify(body) }),
        credentials: 'include'
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, config)
    const data = await response.json()

    if (!response.ok) {
        if (response.status === 401) {
            window.dispatchEvent(new Event('unauthorized'))
            throw new Error("Unauthorized")
        }
        throw new Error(data.detail || "Error")
    }

    return data
}
>>>>>>> 2492deae4a0212fef257663c7b5a19ec48123699
