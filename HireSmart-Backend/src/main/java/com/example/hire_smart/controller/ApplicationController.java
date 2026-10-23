
package com.example.hire_smart.controller;

import com.example.hire_smart.entity.Application;
import com.example.hire_smart.services.ApplicationServices;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationServices services;

    public ApplicationController(ApplicationServices services) {
        this.services = services;
    }

    @PostMapping
    public ResponseEntity<Application> apply(
            @RequestBody Application application) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(services.applyForJob(application));
    }

    @GetMapping
    public ResponseEntity<List<Application>> getAll() {
        return ResponseEntity.ok(services.getAllApplications());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Application> getById(
            @PathVariable Long id) {
        return ResponseEntity.ok(services.getApplicationById(id));
    }

    @GetMapping("/candidate/{candidateId}")
    public ResponseEntity<List<Application>> getByCandidate(
            @PathVariable Long candidateId) {
        return ResponseEntity.ok(
                services.getApplicationsByCandidate(candidateId));
    }

    @GetMapping("/job/{jobId}")
    public ResponseEntity<List<Application>> getByJob(
            @PathVariable Long jobId) {
        return ResponseEntity.ok(services.getApplicationsByJob(jobId));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Application> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {

        String status = body.get("status");

        return ResponseEntity.ok(
                services.updateApplicationStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        services.deleteApplication(id);
        return ResponseEntity.noContent().build();
    }
}
