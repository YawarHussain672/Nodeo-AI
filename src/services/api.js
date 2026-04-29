// Laravel API Service Layer
// Configured for Laravel Sanctum cookie-based authentication

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
const SANCTUM_URL = import.meta.env.VITE_SANCTUM_BASE_URL || 'http://localhost:8000';

// CSRF Token for Laravel
let csrfToken = null;

// Request interceptor for auth headers and CSRF
async function fetchWithAuth(url, options = {}) {
  const fullUrl = url.startsWith('http') ? url : `${API_BASE_URL}${url}`;
  
  const defaultHeaders = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  };

  // Add CSRF token for state-changing methods
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(options.method?.toUpperCase())) {
    if (!csrfToken) {
      await fetchCsrfToken();
    }
    defaultHeaders['X-XSRF-TOKEN'] = csrfToken;
  }

  // Add auth token if available (for JWT or session cookie)
  const token = localStorage.getItem('auth_token');
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    credentials: 'include', // Important for Laravel Sanctum cookies
  };

  const response = await fetch(fullUrl, config);

  // Handle Laravel-specific responses
  if (response.status === 419) {
    // CSRF token mismatch - refresh and retry once
    await fetchCsrfToken();
    return fetchWithAuth(url, options);
  }

  if (response.status === 401) {
    // Unauthorized - clear auth and redirect to login
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    window.location.href = '/login';
    throw new Error('Unauthorized');
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  return response.json();
}

// Fetch CSRF cookie from Laravel
async function fetchCsrfToken() {
  await fetch(`${SANCTUM_URL}/sanctum/csrf-cookie`, {
    credentials: 'include',
  });
  
  // Extract CSRF token from cookie
  const cookies = document.cookie.split(';');
  const xsrfToken = cookies.find(c => c.trim().startsWith('XSRF-TOKEN='));
  if (xsrfToken) {
    csrfToken = decodeURIComponent(xsrfToken.split('=')[1]);
  }
}

// Initialize Sanctum session
export async function initSanctum() {
  await fetchCsrfToken();
}

// ==================== API ENDPOINTS ====================

// Auth
export const auth = {
  login: (email, password) => fetchWithAuth('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }),
  
  register: (data) => fetchWithAuth('/register', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  logout: () => fetchWithAuth('/logout', {
    method: 'POST',
  }),
  
  me: () => fetchWithAuth('/user'),
  
  // Laravel password reset flow
  forgotPassword: (email) => fetchWithAuth('/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  }),
};

// Conversations/Chat
export const conversations = {
  list: () => fetchWithAuth('/conversations'),
  
  get: (id) => fetchWithAuth(`/conversations/${id}`),
  
  create: (data) => fetchWithAuth('/conversations', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  sendMessage: (conversationId, content, agentMentions = []) => 
    fetchWithAuth(`/conversations/${conversationId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ 
        content, 
        agent_mentions: agentMentions,
        type: 'text' 
      }),
    }),
  
  // Real-time: Subscribe to conversation updates
  subscribe: (conversationId, callback) => {
    // Laravel Echo / Pusher integration
    if (window.Echo) {
      return window.Echo.private(`conversation.${conversationId}`)
        .listen('MessageReceived', callback);
    }
  },
};

// Agents
export const agents = {
  list: () => fetchWithAuth('/agents'),
  
  get: (id) => fetchWithAuth(`/agents/${id}`),
  
  update: (id, data) => fetchWithAuth(`/agents/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  chat: (agentId, message) => fetchWithAuth(`/agents/${agentId}/chat`, {
    method: 'POST',
    body: JSON.stringify({ message }),
  }),
  
  // Toggle capabilities
  toggleCapability: (agentId, capability) => fetchWithAuth(`/agents/${agentId}/capabilities`, {
    method: 'PATCH',
    body: JSON.stringify({ capability, enabled: true }),
  }),
};

// Tasks
export const tasks = {
  list: (filters = {}) => {
    const query = new URLSearchParams(filters).toString();
    return fetchWithAuth(`/tasks?${query}`);
  },
  
  get: (id) => fetchWithAuth(`/tasks/${id}`),
  
  create: (data) => fetchWithAuth('/tasks', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  update: (id, data) => fetchWithAuth(`/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  updateStatus: (id, status) => fetchWithAuth(`/tasks/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }),
  
  // Task chat
  sendMessage: (taskId, content) => fetchWithAuth(`/tasks/${taskId}/messages`, {
    method: 'POST',
    body: JSON.stringify({ content }),
  }),
  
  uploadDeliverable: (taskId, file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    return fetchWithAuth(`/tasks/${taskId}/deliverables`, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  },
};

// User Memory
export const memory = {
  get: () => fetchWithAuth('/memory'),
  
  update: (data) => fetchWithAuth('/memory', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  addFact: (key, value) => fetchWithAuth('/memory/facts', {
    method: 'POST',
    body: JSON.stringify({ key, value }),
  }),
  
  deleteFact: (key) => fetchWithAuth(`/memory/facts/${key}`, {
    method: 'DELETE',
  }),
  
  connectSource: (type, credentials) => fetchWithAuth('/memory/sources', {
    method: 'POST',
    body: JSON.stringify({ type, credentials }),
  }),
};

// Integrations/Providers
export const integrations = {
  list: () => fetchWithAuth('/integrations'),
  
  connect: (provider, apiKey) => fetchWithAuth('/integrations', {
    method: 'POST',
    body: JSON.stringify({ provider, api_key: apiKey }),
  }),
  
  disconnect: (id) => fetchWithAuth(`/integrations/${id}`, {
    method: 'DELETE',
  }),
  
  test: (id) => fetchWithAuth(`/integrations/${id}/test`, {
    method: 'POST',
  }),
};

// Settings
export const settings = {
  get: () => fetchWithAuth('/settings'),
  
  update: (data) => fetchWithAuth('/settings', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  updateAppearance: (theme, accentColor) => fetchWithAuth('/settings/appearance', {
    method: 'PATCH',
    body: JSON.stringify({ theme, accent_color: accentColor }),
  }),
};

// Notifications
export const notifications = {
  list: () => fetchWithAuth('/notifications'),
  
  markAsRead: (id) => fetchWithAuth(`/notifications/${id}/read`, {
    method: 'POST',
  }),
  
  markAllRead: () => fetchWithAuth('/notifications/read-all', {
    method: 'POST',
  }),
  
  subscribe: (callback) => {
    if (window.Echo) {
      return window.Echo.private(`App.Models.User.${userId}`)
        .notification(callback);
    }
  },
};

// File Upload (Laravel Storage)
export const uploadFile = async (file, path = 'uploads') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('path', path);
  
  const response = await fetchWithAuth('/upload', {
    method: 'POST',
    body: formData,
    headers: {}, // Browser sets multipart boundary
  });
  
  return response; // Returns { url, path, name }
};

// Export for use in components
export default {
  auth,
  conversations,
  agents,
  tasks,
  memory,
  integrations,
  settings,
  notifications,
  uploadFile,
  initSanctum,
};
