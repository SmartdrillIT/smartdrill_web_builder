// // Definimos la URL base
// export const API_URL = process.env.NEXT_PUBLIC_API_URL;

// // --- CORE: Lógica de Peticiones Nativa ---
// export const apiRequest = async (endpoint, options = {}) => {
//     // Usamos el objeto nativo Headers
//     const headers = new Headers();
//     headers.append('Accept', 'application/json');

//     // Autenticación (Solo en el cliente)
//     if (typeof window !== 'undefined') {
//         const token = localStorage.getItem('token'); 
//         if (token) {
//             headers.append('Authorization', `Bearer ${token}`);
//         }
//     }

//     // Unir headers adicionales si existen
//     if (options.headers) {
//         Object.entries(options.headers).forEach(([key, value]) => {
//             if (value !== undefined) headers.append(key, value);
//         });
//     }

//     const config = {
//         method: options.method || 'GET', 
//         headers: headers,
//     };

//     // Manejo del Cuerpo de la petición
//     if (options.body) {
//         if (options.body instanceof FormData) {
//             // Con FormData, el navegador pone el Content-Type automáticamente con el boundary
//             config.body = options.body;
//         } else {
//             headers.append('Content-Type', 'application/json');
//             config.body = JSON.stringify(options.body);
//         }
//     }

//     try {
//         const response = await fetch(`${API_URL}${endpoint}`, config);

//         // Si hay un error (4xx o 5xx)
//         if (!response.ok) {
//             const errorData = await response.json().catch(() => ({}));
            
//             console.group("❌ ERROR DE PETICIÓN (PrivateService)");
//             console.error(`Endpoint: ${endpoint}`);
//             console.error(`Status: ${response.status}`);
//             console.groupEnd();

//             // Manejo automático de sesión expirada
//             if (response.status === 401 && typeof window !== 'undefined') {
//                 localStorage.removeItem('token');
//                 window.location.href = '/login';
//             }

//             // Construir mensaje de error amigable
//             let errorMessage = errorData.message || `Error ${response.status}`;
//             if (errorData.errors) {
//                 const firstErrorKey = Object.keys(errorData.errors)[0];
//                 errorMessage = errorData.errors[firstErrorKey][0];
//             }

//             const error = new Error(errorMessage);
//             error.status = response.status;
//             error.data = errorData;
//             throw error;
//         }

//         // Casos especiales de respuesta
//         if (options.handleAs === 'blob') return response.blob();
//         if (response.status === 204) return null;

//         // Respuesta exitosa JSON
//         return await response.json();

//     } catch (error) {
//         console.error(`🚨 Fallo crítico en ${endpoint}:`, error.message);
//         throw error;
//     }
// };

// // ==========================================
// // SECCIÓN: EXPORTS (Mantenemos tu misma interfaz)
// // ==========================================

// export const logout = () => apiRequest('/logout', { method: 'POST' });

// // PROYECTOS
// export const getProjects = () => apiRequest('/projects');
// export const getProjectById = (id) => apiRequest(`/projects/${id}`);
// export const addProject = (data) => apiRequest('/projects', { method: 'POST', body: data });
// export const updateProject = (id, data) => apiRequest(`/projects/${id}`, { method: 'PUT', body: data });
// export const deleteProject = (id) => apiRequest(`/projects/${id}`, { method: 'DELETE' });

// // HISTORIAL
// export const getHistories = () => apiRequest('/histories');
// export const getHistoryById = (id) => apiRequest(`/histories/${id}`);
// export const addHistory = (data) => apiRequest('/histories', { method: 'POST', body: data });

// // GITHUB
// export const getGitHistory = (projectId, branch = 'main') => apiRequest(`/projects/${projectId}/git-history?branch=${branch}`);
// export const getGitBranches = (projectId) => apiRequest(`/projects/${projectId}/git-branches`);
// export const getGitCollaborators = (projectId) => apiRequest(`/projects/${projectId}/git-collaborators`);

// // PASANTES
// export const getInterns = () => apiRequest('/interns');
// export const addIntern = (data) => apiRequest('/interns', { method: 'POST', body: data });
// export const updateIntern = (id, data) => apiRequest(`/interns/${id}`, { method: 'PUT', body: data });
// export const deleteIntern = (id) => apiRequest(`/interns/${id}`, { method: 'DELETE' });

// // ASISTENCIA
// export const getAttendanceByDate = (date) => apiRequest(`/assistance/porFecha/${date}`); 
// export const saveAttendance = (data) => apiRequest('/assistance', { method: 'POST', body: data });
// export const getCalendarSummary = (year, month) => apiRequest(`/asistencia/resumen/${year}/${month}`);

// // CALIFICACIONES
// export const getInternQualifications = (internId) => apiRequest(`/qualifications/${internId}`);
// export const addQualification = (data) => apiRequest('/qualifications', { method: 'POST', body: data });
// export const updateQualification = (id, data) => apiRequest(`/qualifications/${id}`, { method: 'PUT', body: data });
// export const deleteQualification = (id) => apiRequest(`/qualifications/${id}`, { method: 'DELETE' });

// // ADMINISTRACIÓN
// export const registerSystemUser = (userData) => apiRequest('/admin/users', { method: 'POST', body: userData });