
package com.example.hire_smart.controller;

import com.example.hire_smart.entity.RecruiterProfile;
import com.example.hire_smart.services.RecruiterProfileServices;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recruiters")
public class RecruiterProfileController {

    private final RecruiterProfileServices services;

    public RecruiterProfileController(RecruiterProfileServices services) {
        this.services = services;
    }

    @PostMapping("/profiles")
    public ResponseEntity<RecruiterProfile> create(
            @RequestBody RecruiterProfile profile) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(services.createProfile(profile));
    }

    @GetMapping("/profiles")
    public ResponseEntity<List<RecruiterProfile>> getAll() {
        return ResponseEntity.ok(services.getAllProfiles());
    }

    @GetMapping("/profiles/{id}")
    public ResponseEntity<RecruiterProfile> getById(
            @PathVariable Long id) {
        return ResponseEntity.ok(services.getProfileById(id));
    }

    @GetMapping("/users/{userId}/profile")
    public ResponseEntity<RecruiterProfile> getByUserId(
            @PathVariable Long userId) {
        return ResponseEntity.ok(services.getProfileByUserId(userId));
    }

    @PutMapping("/profiles/{id}")
    public ResponseEntity<RecruiterProfile> update(
            @PathVariable Long id,
            @RequestBody RecruiterProfile profile) {
        return ResponseEntity.ok(services.updateProfile(id, profile));
    }

    @DeleteMapping("/profiles/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        services.deleteProfile(id);
        return ResponseEntity.noContent().build();
    }
}
