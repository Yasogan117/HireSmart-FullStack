import api from '../api/axios.js';

export const jobService = {
  // Retrieve jobs with optional filters
  getJobs: async (filters = {}) => {
    const res = await api.get('/jobs', { params: filters });
    return res.data;
  },

  // Alias for backward compatibility
  getAllJobs: async (filters = {}) => {
    const res = await api.get('/jobs', { params: filters });
    return res.data;
  },

  // Retrieve featured jobs (or first 6 jobs)
  getFeaturedJobs: async () => {
    const res = await api.get('/jobs');
    const jobs = Array.isArray(res.data) ? res.data : [];
    return jobs.slice(0, 6);
  },

  // Retrieve single job by ID
  getJobById: async (id) => {
    const res = await api.get(`/jobs/${id}`);
    return res.data;
  },

  // Apply to a job by ID
  applyToJob: async (jobId, data = {}) => {
    // If candidateProfile id is directly provided, use it; otherwise resolve from user
    let candidateProfileId = data.candidateProfileId;

    if (!candidateProfileId) {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        const user = JSON.parse(savedUser);
        try {
          const profileRes = await api.get(`/candidates/users/${user.id}/profile`);
          candidateProfileId = profileRes.data?.id;
        } catch (err) {
          // If profile does not exist yet, create one
          try {
            const newProfile = await api.post('/candidates/profiles', {
              user: { id: user.id },
              headline: 'Software Engineer',
            });
            candidateProfileId = newProfile.data?.id;
          } catch (createErr) {
            console.error('Failed to resolve candidate profile:', createErr);
          }
        }
      }
    }

    if (!candidateProfileId) {
      throw new Error('Please complete your candidate profile before applying.');
    }

    const payload = {
      job: { id: Number(jobId) },
      candidateProfile: { id: Number(candidateProfileId) },
      coverLetter: data.coverLetter || '',
    };

    const res = await api.post('/applications', payload);
    return res.data;
  },

  // Retrieve applications for the current logged-in candidate
  getMyApplications: async () => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) return [];

    const user = JSON.parse(savedUser);
    try {
      const profileRes = await api.get(`/candidates/users/${user.id}/profile`);
      const profileId = profileRes.data?.id;
      if (profileId) {
        const res = await api.get(`/applications/candidate/${profileId}`);
        return res.data;
      }
    } catch {
      // Fallback: check all applications if profile not created
      try {
        const res = await api.get('/applications');
        return (res.data || []).filter(
          (app) => app?.candidateProfile?.user?.id === user.id
        );
      } catch {
        return [];
      }
    }
    return [];
  },

  // Filter helper for local search if needed
  searchJobs: async (keyword = '', location = '') => {
    const res = await api.get('/jobs');
    const jobs = Array.isArray(res.data) ? res.data : [];
    const cleanKw = keyword.trim().toLowerCase();
    const cleanLoc = location.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchKw =
        !cleanKw ||
        job.title?.toLowerCase().includes(cleanKw) ||
        job.company?.toLowerCase().includes(cleanKw) ||
        job.description?.toLowerCase().includes(cleanKw);
      const matchLoc = !cleanLoc || job.location?.toLowerCase().includes(cleanLoc);
      return matchKw && matchLoc;
    });
  },
};

export default jobService;
