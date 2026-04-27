// privateService.js

// Definimos la URL base de tu Laravel (ej: http://localhost:8000/api)
export const API_URL = process.env.NEXT_PUBLIC_API_URL;

// --- CORE: Lógica de Peticiones Nativa ---
/**
 * Función base para realizar peticiones fetch al backend
 */
export const apiRequest = async (endpoint, options = {}) => {
    const headers = new Headers();
    headers.append('Accept', 'application/json');

    // Autenticación: Obtenemos el token de Sanctum guardado en el login
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token'); 
        if (token) {
            headers.append('Authorization', `Bearer ${token}`);
        }
    }

    // Mezclar headers personalizados si existen
    if (options.headers) {
        Object.entries(options.headers).forEach(([key, value]) => {
            if (value !== undefined) headers.append(key, value);
        });
    }

    const config = {
        method: options.method || 'GET', 
        headers: headers,
    };

    // Manejo del cuerpo de la petición (JSON o FormData para imágenes)
    if (options.body) {
        if (options.body instanceof FormData) {
            config.body = options.body;
            // Nota: Fetch establece automáticamente el Content-Type para FormData
        } else {
            headers.append('Content-Type', 'application/json');
            config.body = JSON.stringify(options.body);
        }
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, config);

        // Manejo de errores de respuesta
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            
            // Si el token expiró o es inválido (401), limpiamos y redirigimos
            if (response.status === 401 && typeof window !== 'undefined') {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.href = '/distribuidores/login';
            }

            let errorMessage = errorData.message || `Error ${response.status}`;
            const error = new Error(errorMessage);
            error.status = response.status;
            error.errors = errorData.errors; // Para validaciones de Laravel
            throw error;
        }

        return await response.json();
    } catch (error) {
        console.error(`Fallo crítico en ${endpoint}:`, error.message);
        throw error;
    }
};

// ==========================================
// SECCIÓN: AUTENTICACIÓN
// ==========================================

/**
 * Inicia sesión (Genérico)
 * @param {Object} credentials - { username, password }
 */
export const login = (credentials) => 
    apiRequest('/login', { 
        method: 'POST', 
        body: credentials 
    });

// Alias para mantener compatibilidad
export const loginDistributor = login;

/**
 * Registra un nuevo usuario (Genérico)
 * @param {Object} userData - { name, username, email, phone, password, password_confirmation }
 */
export const register = (userData) => 
    apiRequest('/register', { 
        method: 'POST', 
        body: userData 
    });

// Alias para mantener compatibilidad
export const registerDistributor = register;

/**
 * Cierra la sesión y elimina el token del backend
 */
export const logout = () => 
    apiRequest('/logout', { method: 'POST' })
    .finally(() => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
    });

export const logoutDistributor = logout;

// ==========================================
// SECCIÓN: REPARACIONES
// ==========================================

/**
 * Obtiene todas las reparaciones del distribuidor autenticado
 * GET /api/reparaciones
 */
export const getReparaciones = () => apiRequest('/reparaciones');

/**
 * Obtiene el detalle de una reparación específica
 */
export const getReparacionById = (id) => apiRequest(`/reparaciones/${id}`);

/**
 * Registra una nueva orden de reparación
 * @param {Object|FormData} reparacionData 
 */
export const createReparacion = (reparacionData) => 
    apiRequest('/reparaciones', { 
        method: 'POST', 
        body: reparacionData 
    });

/**
 * Actualiza una reparación existente
 */
export const updateReparacion = (id, reparacionData) => 
    apiRequest(`/reparaciones/${id}`, { 
        method: 'PUT', // O 'PATCH' según tu API
        body: reparacionData 
    });