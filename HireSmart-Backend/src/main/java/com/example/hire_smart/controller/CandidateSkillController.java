
package com.example.hire_smart.controller;

import com.example.hire_smart.entity.CandidateSkill;
import com.example.hire_smart.services.CandidateSkillServices;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/candidate-skills")
public class CandidateSkillController {

    private final CandidateSkillServices services;

    public CandidateSkillController(CandidateSkillServices services) {
        this.services = services;
    }

    @PostMapping
    public ResponseEntity<CandidateSkill> add(
            @RequestBody CandidateSkill candidateSkill) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(services.addSkill(candidateSkill));
    }

    @GetMapping
    public ResponseEntity<List<CandidateSkill>> getAll() {
        return ResponseEntity.ok(services.getAllCandidateSkills());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CandidateSkill> getById(
            @PathVariable Long id) {
        return ResponseEntity.ok(services.getById(id));
    }

    @GetMapping("/candidate/{candidateId}")
    public ResponseEntity<List<CandidateSkill>> getByCandidate(
            @PathVariable Long candidateId) {
        return ResponseEntity.ok(
                services.getSkillsByCandidate(candidateId));
    }

    @PatchMapping("/{id}/proficiency")
    public ResponseEntity<CandidateSkill> updateProficiency(
            @PathVariable Long id,
            @RequestBody Map<String, Integer> body) {
        return ResponseEntity.ok(
                services.updateProficiency(id, body.get("level")));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        services.deleteCandidateSkill(id);
        return ResponseEntity.noContent().build();
    }
}
