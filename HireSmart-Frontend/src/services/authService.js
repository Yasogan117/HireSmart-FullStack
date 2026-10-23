import api from '../api/axios.js';

export const authService = {
  // Login with { email, password }
  login: async (data) => {
    const res = await api.post('/auth/login', data);
    return res.data;
  },

  // Register with { fullName, email, password, role }
  register: async (data) => {
    const res = await api.post('/auth/register', data);
    return res.data;
  },

  // Logout current user
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get current user data
  getCurrentUser: async () => {
    const saved = localStorage.getItem('user');
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    if (parsed?.id) {
      try {
        const res = await api.get(`/users/${parsed.id}`);
        return res.data;
      } catch {
        return parsed;
      }
    }
    return parsed;
  },
};

export default authService;
