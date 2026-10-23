
package com.example.hire_smart.services;

import com.example.hire_smart.entity.RecruiterProfile;
import com.example.hire_smart.repository.RecruiterProfileRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RecruiterProfileServices {

    private final RecruiterProfileRepository repository;

    public RecruiterProfileServices(RecruiterProfileRepository repository) {
        this.repository = repository;
    }

    public RecruiterProfile createProfile(RecruiterProfile profile) {
        if (profile.getUser() == null || profile.getUser().getId() == null) {
            throw new RuntimeException("A valid user is required");
        }

        if (repository.existsByUserId(profile.getUser().getId())) {
            throw new RuntimeException("Recruiter profile already exists");
        }

        return repository.save(profile);
    }

    public List<RecruiterProfile> getAllProfiles() {
        return repository.findAll();
    }

    public RecruiterProfile getProfileById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Recruiter profile not found"));
    }

    public RecruiterProfile getProfileByUserId(Long userId) {
        return repository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException(
                        "Recruiter profile not found"));
    }

    public RecruiterProfile updateProfile(
            Long id, RecruiterProfile updatedProfile) {

        RecruiterProfile profile = getProfileById(id);

        profile.setCompanyName(updatedProfile.getCompanyName());
        profile.setCompanyWebsite(updatedProfile.getCompanyWebsite());
        profile.setCompanyLocation(updatedProfile.getCompanyLocation());
        profile.setCompanyDescription(
                updatedProfile.getCompanyDescription());

        return repository.save(profile);
    }

    public void deleteProfile(Long id) {
        repository.delete(getProfileById(id));
    }
}
