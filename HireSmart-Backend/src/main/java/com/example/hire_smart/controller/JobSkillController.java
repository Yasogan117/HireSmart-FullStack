
package com.example.hire_smart.controller;

import com.example.hire_smart.entity.JobSkill;
import com.example.hire_smart.services.JobSkillServices;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/job-skills")
public class JobSkillController {

    private final JobSkillServices services;

    public JobSkillController(JobSkillServices services) {
        this.services = services;
    }

    @PostMapping
    public ResponseEntity<JobSkill> add(@RequestBody JobSkill jobSkill) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(services.addJobSkill(jobSkill));
    }

    @GetMapping
    public ResponseEntity<List<JobSkill>> getAll() {
        return ResponseEntity.ok(services.getAllJobSkills());
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobSkill> getById(@PathVariable Long id) {
        return ResponseEntity.ok(services.getById(id));
    }

    @GetMapping("/job/{jobId}")
    public ResponseEntity<List<JobSkill>> getByJob(
            @PathVariable Long jobId) {
        return ResponseEntity.ok(services.getSkillsByJob(jobId));
    }

    @PatchMapping("/{id}/required")
    public ResponseEntity<JobSkill> updateRequired(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> body) {
        return ResponseEntity.ok(
                services.updateRequired(id, body.get("required")));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        services.deleteJobSkill(id);
        return ResponseEntity.noContent().build();
    }
}
