package com.example.hire_smart.services;

import com.example.hire_smart.entity.CandidateProfile;
import com.example.hire_smart.repository.CandidateProfileRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CandidateProfileServices {

    private final CandidateProfileRepository repository;

    public CandidateProfileServices(CandidateProfileRepository repository) {
        this.repository = repository;
    }

    public CandidateProfile createProfile(CandidateProfile profile) {
        if (profile.getUser() == null || profile.getUser().getId() == null) {
            throw new RuntimeException("A valid user is required");
        }

        if (repository.existsByUserId(profile.getUser().getId())) {
            throw new RuntimeException("Candidate profile already exists");
        }

        return repository.save(profile);
    }

    public List<CandidateProfile> getAllProfiles() {
        return repository.findAll();
    }

    public CandidateProfile getProfileById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Candidate profile not found"));
    }

    public CandidateProfile getProfileByUserId(Long userId) {
        return repository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException(
                        "Candidate profile not found"));
    }

    public CandidateProfile updateProfile(
            Long id, CandidateProfile updatedProfile) {

        CandidateProfile profile = getProfileById(id);

        profile.setHeadline(updatedProfile.getHeadline());
        profile.setSummary(updatedProfile.getSummary());
        profile.setPhone(updatedProfile.getPhone());
        profile.setLocation(updatedProfile.getLocation());
        profile.setEducation(updatedProfile.getEducation());
        profile.setExperience(updatedProfile.getExperience());
        profile.setResumeUrl(updatedProfile.getResumeUrl());
        profile.setPortfolioUrl(updatedProfile.getPortfolioUrl());
        profile.setGithubUrl(updatedProfile.getGithubUrl());
        profile.setLinkedinUrl(updatedProfile.getLinkedinUrl());

        return repository.save(profile);
    }

    public void deleteProfile(Long id) {
        repository.delete(getProfileById(id));
    }
}

