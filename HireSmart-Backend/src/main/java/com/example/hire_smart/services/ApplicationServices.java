
package com.example.hire_smart.services;

import com.example.hire_smart.entity.Application;
import com.example.hire_smart.repository.ApplicationRepository;
import com.example.hire_smart.repository.CandidateProfileRepository;
import com.example.hire_smart.repository.JobRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ApplicationServices {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final CandidateProfileRepository candidateRepository;

    public ApplicationServices(
            ApplicationRepository applicationRepository,
            JobRepository jobRepository,
            CandidateProfileRepository candidateRepository) {
        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
        this.candidateRepository = candidateRepository;
    }

    public Application applyForJob(Application application) {
        if (application.getJob() == null
                || application.getJob().getId() == null
                || application.getCandidateProfile() == null
                || application.getCandidateProfile().getId() == null) {
            throw new RuntimeException("Job and candidate are required");
        }

        Long jobId = application.getJob().getId();
        Long candidateId = application.getCandidateProfile().getId();

        application.setJob(jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found")));

        application.setCandidateProfile(
                candidateRepository.findById(candidateId)
                        .orElseThrow(() -> new RuntimeException(
                                "Candidate profile not found")));

        if (applicationRepository
                .existsByJobIdAndCandidateProfileId(jobId, candidateId)) {
            throw new RuntimeException(
                    "You have already applied for this job");
        }

        application.setStatus("PENDING");
        return applicationRepository.save(application);
    }

    public List<Application> getAllApplications() {
        return applicationRepository.findAll();
    }

    public Application getApplicationById(Long id) {
        return applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Application not found"));
    }

    public List<Application> getApplicationsByCandidate(Long candidateId) {
        return applicationRepository
                .findByCandidateProfileId(candidateId);
    }

    public List<Application> getApplicationsByJob(Long jobId) {
        return applicationRepository.findByJobId(jobId);
    }

    public Application updateApplicationStatus(Long id, String status) {
        if (status == null || !List.of(
                "PENDING", "REVIEWING", "SHORTLISTED",
                "ACCEPTED", "REJECTED", "WITHDRAWN"
        ).contains(status)) {
            throw new RuntimeException("Invalid application status");
        }

        Application application = getApplicationById(id);
        application.setStatus(status);

        return applicationRepository.save(application);
    }

    public void deleteApplication(Long id) {
        applicationRepository.delete(getApplicationById(id));
    }
}
