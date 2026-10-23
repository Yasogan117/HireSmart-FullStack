
package com.example.hire_smart.controller;

import com.example.hire_smart.entity.CandidateProfile;
import com.example.hire_smart.services.CandidateProfileServices;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/candidates")
public class CandidateProfileController {

    private final CandidateProfileServices services;

    public CandidateProfileController(CandidateProfileServices services) {
        this.services = services;
    }

    @PostMapping("/profiles")
    public ResponseEntity<CandidateProfile> create(
            @RequestBody CandidateProfile profile) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(services.createProfile(profile));
    }

    @GetMapping("/profiles")
    public ResponseEntity<List<CandidateProfile>> getAll() {
        return ResponseEntity.ok(services.getAllProfiles());
    }

    @GetMapping("/profiles/{id}")
    public ResponseEntity<CandidateProfile> getById(
            @PathVariable Long id) {
        return ResponseEntity.ok(services.getProfileById(id));
    }

    @GetMapping("/users/{userId}/profile")
    public ResponseEntity<CandidateProfile> getByUserId(
            @PathVariable Long userId) {
        return ResponseEntity.ok(services.getProfileByUserId(userId));
    }

    @PutMapping("/profiles/{id}")
    public ResponseEntity<CandidateProfile> update(
            @PathVariable Long id,
            @RequestBody CandidateProfile profile) {
        return ResponseEntity.ok(services.updateProfile(id, profile));
    }

    @DeleteMapping("/profiles/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        services.deleteProfile(id);
        return ResponseEntity.noContent().build();
    }
}
