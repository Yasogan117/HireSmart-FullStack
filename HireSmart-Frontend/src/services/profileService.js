import api from '../api/axios.js';

export const profileService = {
  // Retrieve profile for current user
  getProfile: async () => {
    const saved = localStorage.getItem('user');
    if (!saved) throw new Error('User not authenticated');
    const user = JSON.parse(saved);

    if (user.role === 'RECRUITER') {
      try {
        const res = await api.get(`/recruiters/users/${user.id}/profile`);
        return res.data;
      } catch (err) {
        if (err.response && err.response.status === 404) {
          // Initialize recruiter profile
          const createRes = await api.post('/recruiters/profiles', {
            user: { id: user.id },
            companyName: 'My Company',
          });
          return createRes.data;
        }
        throw err;
      }
    } else {
      try {
        const res = await api.get(`/candidates/users/${user.id}/profile`);
        return res.data;
      } catch (err) {
        if (err.response && err.response.status === 404) {
          // Initialize candidate profile
          const createRes = await api.post('/candidates/profiles', {
            user: { id: user.id },
            headline: 'Software Engineer',
          });
          return createRes.data;
        }
        throw err;
      }
    }
  },

  // Update profile data
  updateProfile: async (data) => {
    const saved = localStorage.getItem('user');
    if (!saved) throw new Error('User not authenticated');
    const user = JSON.parse(saved);

    const profileId = data.id;
    if (!profileId) {
      throw new Error('Profile ID is required for update');
    }

    if (user.role === 'RECRUITER') {
      const res = await api.put(`/recruiters/profiles/${profileId}`, data);
      return res.data;
    } else {
      const res = await api.put(`/candidates/profiles/${profileId}`, data);
      return res.data;
    }
  },

  // Upload photo file via multipart/form-data
  uploadPhoto: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  },

  // Upload resume PDF file via multipart/form-data
  uploadResume: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  },
};

export default profileService;
