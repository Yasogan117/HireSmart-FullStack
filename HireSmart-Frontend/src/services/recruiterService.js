import api from '../api/axios.js';

export const recruiterService = {
  // Post a new job
  postJob: async (data) => {
    // Map fields cleanly to backend Job entity expectations
    const payload = {
      title: data.title,
      description: data.description,
      company: data.company,
      location: data.location,
      jobType: data.jobType || 'Full-time',
      minSalary: Number(data.minSalary) || 0,
      maxSalary: Number(data.maxSalary) || 0,
      experience: data.experience || '0-2 years',
    };
    const res = await api.post('/jobs', payload);
    return res.data;
  },

  // Retrieve recruiter's posted jobs
  getMyJobs: async () => {
    const res = await api.get('/jobs');
    const allJobs = Array.isArray(res.data) ? res.data : [];

    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        const profileRes = await api.get(`/recruiters/users/${user.id}/profile`);
        const companyName = profileRes.data?.companyName?.trim()?.toLowerCase();
        if (companyName) {
          const matchingJobs = allJobs.filter(
            (j) => j.company?.trim()?.toLowerCase() === companyName
          );
          if (matchingJobs.length > 0) return matchingJobs;
        }
      } catch {
        // Fall back to returning all jobs if recruiter profile not yet configured
      }
    }
    return allJobs;
  },

  // Retrieve applications submitted for a specific job
  getApplicants: async (jobId) => {
    const res = await api.get(`/applications/job/${jobId}`);
    return res.data;
  },

  // Update applicant status (PENDING, REVIEWING, SHORTLISTED, ACCEPTED, REJECTED, WITHDRAWN)
  updateApplicationStatus: async (applicationId, status) => {
    const res = await api.patch(`/applications/${applicationId}/status`, {
      status,
    });
    return res.data;
  },
};

export default recruiterService;
